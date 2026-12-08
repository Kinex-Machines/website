from pathlib import Path
from math import acos, atan2, cos, sin, hypot
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'art'
FRAMES = 64
SIZE = (112, 104)
PALETTE = {1: (34, 37, 34, 110), 2: (247, 248, 247, 255)}


class PixelScene:
    def __init__(self):
        self.image = Image.new('P', SIZE, 0)
        self.draw = ImageDraw.Draw(self.image)

    def box(self, bounds, fill=2):
        self.draw.rectangle(bounds, fill=fill, outline=1)

    def joint(self, x, y, radius):
        r = radius
        self.draw.polygon([
            (x-r+2, y-r), (x+r-2, y-r), (x+r, y-r+2), (x+r, y+r-2),
            (x+r-2, y+r), (x-r+2, y+r), (x-r, y+r-2), (x-r, y-r+2),
        ], fill=2, outline=1)
        for yy in range(y-r+3, y+r-1, 2):
            self.draw.point((x+r-1, yy), fill=1)
        self.box((x-2, y-2, x+2, y+2), 1)
        self.draw.point((x, y), fill=2)

    def link(self, start, end, width):
        dx, dy = end[0]-start[0], end[1]-start[1]
        length = hypot(dx, dy)
        nx, ny = -dy/length*width/2, dx/length*width/2
        points = [(round(x+sign*nx), round(y+sign*ny)) for x, y, sign in [
            (*start, 1), (*end, 1), (*end, -1), (*start, -1),
        ]]
        self.draw.polygon(points, fill=2, outline=1)
        self.draw.line([points[0], points[1]], fill=1, width=2)
        for amount in range(3, round(length)-2, 3):
            x = round(start[0] + dx*amount/length + nx*.58)
            y = round(start[1] + dy*amount/length + ny*.58)
            self.draw.point((x, y), fill=1)

    def parcel(self, x, y):
        x, y = round(x), round(y)
        self.box((x-5, y, x+5, y+10))
        self.draw.rectangle((x-1, y+1, x+1, y+3), fill=1)
        for yy in range(y+5, y+10, 2):
            self.draw.point((x+3, yy), fill=1)

    def rgba(self):
        result = Image.new('RGBA', SIZE, (0, 0, 0, 0))
        result.putdata([PALETTE.get(self.image.getpixel((x, y)), (0, 0, 0, 0))
                        for y in range(SIZE[1]) for x in range(SIZE[0])])
        return result

    def export_svg(self, filename, title):
        paths = {1: [], 2: []}
        for y in range(SIZE[1]):
            x = 0
            while x < SIZE[0]:
                color = self.image.getpixel((x, y))
                end = x + 1
                while end < SIZE[0] and self.image.getpixel((end, y)) == color:
                    end += 1
                if color:
                    paths[color].append(f'M{x} {y}h{end-x}v1H{x}z')
                x = end
        markup = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 112 104" shape-rendering="crispEdges">', f'  <title>{title}</title>']
        for index, (red, green, blue, alpha) in PALETTE.items():
            color = f'#{red:02x}{green:02x}{blue:02x}'
            markup.append(f'  <path fill="{color}" fill-opacity="{alpha/255:.4f}" d="{"".join(paths[index])}"/>')
        markup.append('</svg>')
        (OUT / filename).write_text('\n'.join(markup) + '\n', encoding='utf-8')


def ease(a, b, value):
    value = min(1, max(0, value))
    return a + (b-a) * value*value*(3-2*value)


def wrist_pose(t, start, end):
    poses = [(0, start, 38), (.10, start, 38), (.25, start, 63),
             (.30, start, 63), (.45, start, 34), (.60, end, 34),
             (.73, end, 63), (.78, end, 63), (.90, end, 38), (1, start, 38)]
    for (ta, xa, ya), (tb, xb, yb) in zip(poses, poses[1:]):
        if ta <= t <= tb:
            progress = (t-ta)/(tb-ta)
            return round(ease(xa, xb, progress)), round(ease(ya, yb, progress))
    return start, 38


def draw_frame(t, mirrored=False):
    s = PixelScene()
    d = s.draw
    shoulder = (87, 65) if mirrored else (27, 65)
    start, end = (24, 50) if mirrored else (66, 91)
    wrist = wrist_pose(t, start, end)
    base_x = shoulder[0]
    belt_left, belt_right = (7, 68) if mirrored else (53, 104)

    s.box((base_x-14, 81, base_x+14, 86))
    s.box((base_x-11, 87, base_x-7, 91), 1)
    s.box((base_x+7, 87, base_x+11, 91), 1)
    s.box((base_x-8, 65, base_x+8, 80))
    d.rectangle((base_x+5, 67, base_x+7, 79), fill=1)
    s.box((base_x-11, 63, base_x+11, 67))
    for x in (base_x-10, base_x+10):
        d.point((x, 83), fill=1)

    s.box((belt_left, 84, belt_right, 90))
    for x in range(belt_left+4, belt_right-2, 8):
        s.box((x, 86, x+2, 88))
    s.box((belt_left+4, 91, belt_left+7, 96))
    s.box((belt_right-7, 91, belt_right-4, 96))
    belt_offset = round(10*t) % 5
    for x in range(belt_left+2+belt_offset, belt_right-1, 5):
        d.point((x, 84), fill=2)

    if t < .30:
        part_x, part_y = start, 73
    elif t < .76:
        part_x, part_y = wrist[0], wrist[1]+10
    else:
        part_x = ease(end, start, (t-.90)/.10) if t >= .90 else end
        part_y = 73
    s.parcel(part_x, part_y)

    # Solve two rigid links, then rasterize each pose on the same pixel grid.
    dx, dy = wrist[0]-shoulder[0], wrist[1]-shoulder[1]
    length = hypot(dx, dy)
    link_length = 34
    angle = atan2(dy, dx) + (1 if mirrored else -1)*acos(min(1, length/(2*link_length)))
    elbow = (round(shoulder[0]+link_length*cos(angle)), round(shoulder[1]+link_length*sin(angle)))
    s.link(shoulder, elbow, 12)
    s.link(elbow, wrist, 9)
    cable_side = 1 if mirrored else -1
    d.line([(shoulder[0]+cable_side*9, shoulder[1]),
            (elbow[0]+cable_side*8, elbow[1]-3),
            (elbow[0]+cable_side*4, elbow[1]-7),
            (wrist[0], wrist[1]-5)], fill=1)
    s.joint(*shoulder, 7)
    s.joint(*elbow, 6)
    s.joint(*wrist, 4)
    x, y = wrist
    s.box((x-4, y+3, x+4, y+7))
    spread = 6 if .27 <= t < .76 else 9
    d.line([(x-3, y+7), (x-spread, y+10), (x-spread, y+17), (x-spread+2, y+17)], fill=1)
    d.line([(x+3, y+7), (x+spread, y+10), (x+spread, y+17), (x+spread-2, y+17)], fill=1)
    return s


def render(name, mirrored=False, offset=0):
    sheet = Image.new('RGBA', (SIZE[0]*FRAMES, SIZE[1]), (0, 0, 0, 0))
    for frame in range(FRAMES):
        scene = draw_frame(((frame+offset) % FRAMES)/FRAMES, mirrored)
        sheet.paste(scene.rgba(), (frame*SIZE[0], 0))
        if frame == 0:
            scene.export_svg(f'pixel-{name}-arm.svg', 'Monochrome pixel art of an industrial robot arm')
    sheet.save(OUT / f'pixel-{name}-motion.png', optimize=True)


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    render('picking')
    render('sorting', mirrored=True, offset=32)
    print('Rendered two monochrome 64-frame robot animations and their stills.')
