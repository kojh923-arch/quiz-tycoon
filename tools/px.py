"""Tiny pixel-art engine: layered masks, shading, sel-out lines, outer outline."""
import numpy as np
from PIL import Image, ImageDraw

W = H = 96
OUT = (91, 64, 51, 255)  # #5B4033 outer outline


def hx(s, a=255):
    s = s.lstrip('#')
    return (int(s[0:2], 16), int(s[2:4], 16), int(s[4:6], 16), a)


def darker(c, f=0.78):
    return (int(c[0] * f), int(c[1] * f), int(c[2] * f), 255)


class Sprite:
    def __init__(self):
        self.img = np.zeros((H, W, 4), dtype=np.uint8)
        self.sil = np.zeros((H, W), dtype=bool)

    # ---- mask builders -------------------------------------------------
    @staticmethod
    def m_ellipse(x0, y0, x1, y1):
        im = Image.new('L', (W, H), 0)
        ImageDraw.Draw(im).ellipse([x0, y0, x1, y1], fill=255)
        return np.array(im) > 0

    @staticmethod
    def m_rect(x0, y0, x1, y1, r=0):
        im = Image.new('L', (W, H), 0)
        d = ImageDraw.Draw(im)
        if r:
            d.rounded_rectangle([x0, y0, x1, y1], radius=r, fill=255)
        else:
            d.rectangle([x0, y0, x1, y1], fill=255)
        return np.array(im) > 0

    @staticmethod
    def m_poly(pts):
        im = Image.new('L', (W, H), 0)
        ImageDraw.Draw(im).polygon(pts, fill=255)
        return np.array(im) > 0

    # ---- painting ------------------------------------------------------
    @staticmethod
    def _shift(m, dy, dx):
        out = np.zeros_like(m)
        ys = slice(max(dy, 0), H + min(dy, 0))
        yd = slice(max(-dy, 0), H + min(-dy, 0))
        xs = slice(max(dx, 0), W + min(dx, 0))
        xd = slice(max(-dx, 0), W + min(-dx, 0))
        out[yd, xd] = m[ys, xs]
        return out

    def part(self, mask, base, shade=None, hl=None, line=None, k=3, hk=1,
             line_on=True, clip=None):
        """Paint a region. shade on bottom-right rim, highlight on top-left rim,
        sel-out line on the region border."""
        if clip is not None:
            mask = mask & clip
        base = hx(base) if isinstance(base, str) else base
        shade = hx(shade) if isinstance(shade, str) else (shade or darker(base, 0.86))
        line_c = hx(line) if isinstance(line, str) else (line or darker(base, 0.66))
        self.img[mask] = base
        if k:
            m_br = self._shift(mask, k, k)
            self.img[mask & ~m_br] = shade
        if hl:
            hlc = hx(hl) if isinstance(hl, str) else hl
            m_tl = self._shift(mask, -hk - 1, -hk - 1)
            m_tl2 = self._shift(mask, -1, -1)
            self.img[mask & m_tl2 & ~m_tl] = hlc
        if line_on:
            er = mask & self._shift(mask, 1, 0) & self._shift(mask, -1, 0) \
                & self._shift(mask, 0, 1) & self._shift(mask, 0, -1)
            self.img[mask & ~er] = line_c
        self.sil |= mask
        return mask

    def px(self, pts, color):
        c = hx(color) if isinstance(color, str) else color
        for (x, y) in pts:
            if 0 <= x < W and 0 <= y < H:
                self.img[y, x] = c
                self.sil[y, x] = True

    def rect(self, x0, y0, x1, y1, color):
        c = hx(color) if isinstance(color, str) else color
        self.img[y0:y1 + 1, x0:x1 + 1] = c
        self.sil[y0:y1 + 1, x0:x1 + 1] = True

    def finish(self):
        s = self.sil
        grow = s | self._shift(s, 1, 0) | self._shift(s, -1, 0) | \
            self._shift(s, 0, 1) | self._shift(s, 0, -1)
        ring = grow & ~s
        self.img[ring] = OUT
        return Image.fromarray(self.img, 'RGBA')


# ---- shared face helpers ---------------------------------------------------
EYE = '#4A3328'


def eyes(sp, lx, rx, y, h=10, iris='#7A5A9E', mode='open'):
    """Big chibi eyes, 6px wide. lx/rx = left x of each eye."""
    ic = hx(iris)
    top = darker(ic, 0.7)
    low = (min(255, int(ic[0] * 1.18) + 20), min(255, int(ic[1] * 1.18) + 20), min(255, int(ic[2] * 1.18) + 20), 255)
    for i, ex in enumerate((lx, rx)):
        if mode == 'open':
            sp.rect(ex, y, ex + 5, y + h - 1, EYE)
            sp.rect(ex + 1, y + 1, ex + 4, y + h - 2, ic)
            sp.rect(ex + 1, y + 1, ex + 4, y + 3, top)
            sp.rect(ex + 1, y + h - 4, ex + 4, y + h - 2, low)
            sp.rect(ex + 2, y + 4, ex + 3, y + 6, EYE)  # pupil
            sp.rect(ex + 1, y + 2, ex + 2, y + 3, '#FFFFFF')
            sp.px([(ex + 4, y + h - 3)], '#FFFFFF')
            # lashes: top bar thicker + outer flick
            sp.rect(ex - 1, y - 1, ex + 6, y - 1, EYE)
            sp.px([(ex - 2, y - 2) if i == 0 else (ex + 7, y - 2)], EYE)
        elif mode == 'smile':  # ^ ^
            sp.px([(ex, y + 5), (ex + 1, y + 4), (ex + 2, y + 3), (ex + 3, y + 3),
                   (ex + 4, y + 4), (ex + 5, y + 5)], EYE)
            sp.px([(ex + 1, y + 3), (ex + 4, y + 3), (ex + 2, y + 2), (ex + 3, y + 2)], EYE)
        elif mode == 'smug':  # half-lidded
            sp.rect(ex, y + 4, ex + 5, y + h - 1, EYE)
            sp.rect(ex + 1, y + 5, ex + 4, y + h - 2, ic)
            sp.rect(ex + 2, y + 6, ex + 3, y + h - 2, EYE)
            sp.rect(ex - 1, y + 3, ex + 6, y + 3, EYE)
            sp.px([(ex + 1, y + 5)], '#FFFFFF')
        elif mode == 'sleepy':
            sp.rect(ex, y + 6, ex + 5, y + 6, EYE)
            sp.px([(ex, y + 5), (ex + 5, y + 5)], EYE)


def blush(sp, lx, rx, y, c='#F7A8B8'):
    for bx in (lx, rx):
        sp.rect(bx, y, bx + 4, y + 1, c)
        sp.px([(bx + 1, y), (bx + 3, y)], '#FFC9D3')


def mouth(sp, cx, y, mode='smile'):
    if mode == 'smile':
        sp.px([(cx - 2, y), (cx - 1, y + 1), (cx, y + 1), (cx + 1, y + 1), (cx + 2, y)], EYE)
    elif mode == 'open':
        sp.rect(cx - 2, y, cx + 2, y + 2, EYE)
        sp.rect(cx - 1, y + 2, cx + 1, y + 2, '#F4978E')
        sp.px([(cx - 2, y + 2), (cx + 2, y + 2)], (0, 0, 0, 0))
    elif mode == 'cat':
        sp.px([(cx, y), (cx - 1, y + 1), (cx - 2, y + 1), (cx + 1, y + 1), (cx + 2, y + 1)], EYE)
    elif mode == 'smirk':
        sp.px([(cx - 2, y + 1), (cx - 1, y + 1), (cx, y + 1), (cx + 1, y), (cx + 2, y - 1)], EYE)
    elif mode == 'o':
        sp.rect(cx - 1, y, cx + 1, y + 1, EYE)
