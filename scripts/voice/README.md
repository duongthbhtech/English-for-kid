# Thu giọng đọc

Các câu trong app được thu sẵn thành mp3 ở `public/voice/`, bằng
[Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache-2.0), giọng Anh – Mỹ.
Câu chưa thu thì app tự đọc bằng giọng máy, nên quên thu cũng không hỏng gì.

Thêm từ hay sửa câu xong thì thu bổ sung (chỉ thu câu mới, chạy lại là làm tiếp):

```bash
python3.13 -m venv /tmp/voice && /tmp/voice/bin/pip install kokoro-onnx lameenc
cd /tmp/voice
curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
cd -
node scripts/voice/export.mjs /tmp/voice/lines.json
/tmp/voice/bin/python scripts/voice/record.py /tmp/voice/lines.json /tmp/voice public/voice
node scripts/voice/index.mjs /tmp/voice/lines.json
```

Bước cuối cập nhật `index.json` và xoá những bản thu không còn câu nào dùng.

Đổi giọng hoặc tốc độ: sửa `VOICES` và `speed` trong `record.py`, xoá `public/voice/*.mp3` rồi thu lại.
