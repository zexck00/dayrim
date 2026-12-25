"""Joins the four sprite lists into sprites.json. Usage: python3 merge_sprites.py <weapons folder>"""
import json, sys, os
D = sys.argv[1]; F = [f'{D}/sprites/sprites_{i}.json' for i in range(4)]; order = [w['id'] for w in json.load(open(f'{D}/weapons.json'))['weapons']]; l = sorted([p for f in F for p in json.load(open(f))], key=lambda p: order.index(p['id']))
json.dump(dict(pixels_per_metre=240, anchor='pixel where the middle of the grip lands', view='turn and pitch in degrees; 90 and 0 is straight from the side with barrels pointing right', weapons=l), open(f'{D}/sprites/sprites.json', 'w'), indent=1)
for f in F: os.remove(f)
