"""把原始音效包整理成 library/sfx/ 里统一规格的文件。

做的事：
1. 去掉开头静音，让声音在第 0 帧就响，触发点和动画对齐；
2. 按类别截短并淡出，长音效（滴答、干扰）只留一小段；
3. 统一响度：有声部分 RMS 调到 -20 dBFS，峰值不超过 -3 dBFS；
4. 输出 48 kHz 单声道 16-bit WAV，文件名改成英文 id。

用法：python scripts/build_sfx.py <解压后的音效包目录> [输出目录，默认 library/sfx]
依赖：PyAV（pip install av）、numpy。规范见 library/sfx/README.md。
"""

import json
import math
import os
import re
import sys
import wave

import av
import numpy as np

SR = 48000
TARGET_RMS_DB = -20.0
PEAK_CEIL_DB = -3.0

# 文件名前缀 -> (id 前缀, 最长秒数, 淡出秒数)
CATEGORIES = {
    "POP": ("pop", 0.6, 0.08),
    "WHOOSH": ("whoosh", 1.4, 0.25),
    "盖章": ("stamp", 0.8, 0.12),
    "滴答": ("tick", 3.0, 0.3),
    "干扰": ("glitch", 1.2, 0.2),
    "叮": ("ding", 1.5, 0.3),
}
# 个别文件单独定长度
OVERRIDES = {"stamp-02": 1.0}


def decode(path):
    c = av.open(path)
    s = c.streams.audio[0]
    rs = av.AudioResampler(format="flt", layout="mono", rate=SR)
    out = []
    for fr in c.decode(s):
        out += [o.to_ndarray().ravel() for o in rs.resample(fr)]
    out += [o.to_ndarray().ravel() for o in rs.resample(None)]
    c.close()
    return np.concatenate(out).astype(np.float64)


def db(x):
    return 20 * math.log10(max(x, 1e-12))


def process(x, max_len, fade):
    idx = np.where(np.abs(x) > 10 ** (-50 / 20))[0]
    start = max(idx[0] - int(0.005 * SR), 0) if len(idx) else 0
    x = x[start : start + int(max_len * SR)].copy()
    n_in = min(int(0.003 * SR), len(x))
    x[:n_in] *= np.linspace(0, 1, n_in)
    n_out = min(int(fade * SR), len(x))
    x[-n_out:] *= np.linspace(1, 0, n_out) ** 2
    w = int(0.05 * SR)
    n = max(len(x) // w, 1)
    r = np.sqrt((x[: n * w].reshape(n, -1) ** 2).mean(1) + 1e-12)
    act = r[r > 10 ** (-45 / 20)]
    rms = db(math.sqrt((act**2).mean())) if len(act) else -99
    gain = TARGET_RMS_DB - rms
    peak = db(np.abs(x).max())
    gain = min(gain, PEAK_CEIL_DB - peak)
    return x * 10 ** (gain / 20), start / SR, rms, peak, gain


def main():
    src = sys.argv[1]
    dst = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(__file__), "..", "library", "sfx")
    os.makedirs(dst, exist_ok=True)
    report = []
    for dp, _, files in sorted(os.walk(src)):
        for f in sorted(files):
            m = re.match(r"(POP|WHOOSH|盖章|滴答|干扰|叮)_(\d+)_(.+)\.(wav|mp3)$", f)
            if not m:
                continue
            prefix, max_len, fade = CATEGORIES[m.group(1)]
            sid = f"{prefix}-{int(m.group(2)):02d}"
            max_len = OVERRIDES.get(sid, max_len)
            y, lead, rms, peak, gain = process(decode(os.path.join(dp, f)), max_len, fade)
            pcm = (np.clip(y, -1, 1) * 32767).astype("<i2")
            with wave.open(os.path.join(dst, sid + ".wav"), "wb") as w:
                w.setnchannels(1)
                w.setsampwidth(2)
                w.setframerate(SR)
                w.writeframes(pcm.tobytes())
            report.append(
                {
                    "id": sid,
                    "source": f,
                    "label": m.group(3),
                    "duration": round(len(y) / SR, 2),
                    "trimmedLead": round(lead, 3),
                    "sourceRmsDb": round(rms, 1),
                    "sourcePeakDb": round(peak, 1),
                    "gainDb": round(gain, 1),
                }
            )
            print(f"{sid}  {len(y) / SR:5.2f}s  gain {gain:+.1f} dB  <- {f}")
    with open(os.path.join(dst, "build_report.json"), "w", encoding="utf-8") as fp:
        json.dump(report, fp, ensure_ascii=False, indent=2)


if __name__ == "__main__":
    main()
