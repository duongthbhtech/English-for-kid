"""Thu các câu trong lines.json thành mp3 bằng Kokoro-82M (Apache-2.0). Cách dùng: README.md."""
import json
import sys
from pathlib import Path

import lameenc
import numpy as np
import onnxruntime as ort
from kokoro_onnx import Kokoro

RATE = 24000
# Giọng Anh – Mỹ.
VOICES = {"narrator": "af_heart", "girl": "af_heart", "woman": "af_bella", "man": "am_michael", "boy": "am_puck"}


def silence(seconds):
    return np.zeros(int(RATE * seconds), dtype=np.float32)


def after_lead_in(audio):
    """Bỏ câu dẫn "Listen.", tức mọi thứ trước hết khoảng lặng đầu tiên. Không tìm ra thì trả None."""
    frame = RATE // 100
    frames = audio[: len(audio) // frame * frame].reshape(-1, frame)
    quiet = np.sqrt(np.mean(frames**2, axis=1)) < 0.006
    start = None
    for i in range(20, len(quiet)):
        if quiet[i]:
            start = i if start is None else start
        elif start is not None:
            if i - start >= 8:
                # Chừa 30ms để không cụt phụ âm nhẹ ở đầu từ.
                rest = audio[(i - 3) * frame :]
                return rest if len(rest) >= RATE * 0.2 else None
            start = None
    return None


def speak(kokoro, text, voice, speed):
    # Đọc chậm một câu ngắn đứng riêng thì Kokoro chèn âm lạ ở đầu ("fish" thành "a-vish").
    # Cho nói một câu dẫn trước rồi cắt đi là hết.
    if len(text.split()) <= 8:
        audio, _ = kokoro.create(f"Listen. {text}", voice=voice, speed=speed, lang="en-us")
        cut = after_lead_in(audio)
        if cut is not None:
            return cut
        print("không cắt được câu dẫn, đọc ở tốc độ gốc:", text, flush=True)
        speed = 1.0
    return kokoro.create(text, voice=voice, speed=speed, lang="en-us")[0]


def encode(audio):
    enc = lameenc.Encoder()
    enc.set_bit_rate(32)
    enc.set_in_sample_rate(RATE)
    enc.set_channels(1)
    enc.set_quality(2)
    pcm = (np.clip(audio, -1, 1) * 32767).astype(np.int16).tobytes()
    return bytes(enc.encode(pcm)) + bytes(enc.flush())


def main(lines_file, model_dir, out_dir, part=0, parts=1, threads=0):
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    opts = ort.SessionOptions()
    opts.intra_op_num_threads = threads
    session = ort.InferenceSession(f"{model_dir}/kokoro-v1.0.onnx", opts, providers=["CPUExecutionProvider"])
    kokoro = Kokoro.from_session(session, f"{model_dir}/voices-v1.0.bin")

    for line in json.loads(Path(lines_file).read_text())[part::parts]:
        target = out / f"{line['id']}.mp3"
        if target.exists():
            continue  # chạy lại là làm tiếp chỗ dở
        text = line["text"]
        # Tên chữ cái A đọc là "ây"; để nguyên thì máy đọc như mạo từ "a".
        if text.startswith("A is for "):
            text = "Eigh" + text[1:]
        if text[-1] not in ".!?\"')":
            text += "."
        speed = 0.75 if len(text.split()) <= 2 else 0.8
        # "burger" đọc chậm quá thì méo thành "borgar", "barges".
        if "burger" in text.lower() and speed == 0.8:
            speed = 0.9
        # "penalty" đọc lẻ ở 0.75 nghe thành "panel three".
        if text.lower() == "penalty.":
            speed = 0.85
        audio = speak(kokoro, text, VOICES[line["voice"]], speed)
        # Đều âm lượng giữa các câu, chừa đỉnh để không vỡ tiếng.
        loud = np.sqrt(np.mean(audio**2)) or 1
        audio = audio * min(0.1 / loud, 0.95 / np.abs(audio).max())
        tmp = target.with_suffix(".part")
        tmp.write_bytes(encode(np.concatenate([silence(0.05), audio.astype(np.float32), silence(0.3)])))
        tmp.rename(target)


if __name__ == "__main__":
    a = sys.argv
    main(a[1], a[2], a[3], *(int(x) for x in a[4:]))
