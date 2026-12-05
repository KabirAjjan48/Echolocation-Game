LARCHROW - 16x16 DUNGEON TILESET
309 top-down tiles, 16x16 px, for dungeons, prisons, crypts, trap halls and treasure rooms. Same 32-colour palette as the
Larchrow Pixel Dungeon & Overworld Tileset, Village & Cave Expansion, RPG Item Icons, 16x16 Characters & Monsters,
16x16 Effects & Projectiles and 16x16 Interior Tileset. Hard pixels only (alpha fully on or off), 1px dark outline on every
free-standing sprite (floor decals such as cobwebs, stains and the ritual circle are flat paint without outline).
Uses the same wall system as the Interior Tileset (caps on top + face pairs), so both packs combine directly.

FILES
Tilesheets/larchrow_dungeon_16x16.png      tilesheet 256x368 (16 columns x 23 rows, 16x16 grid, no margin/spacing)
Tilesheets/larchrow_dungeon_48x48_3x.png   same sheet scaled 3x nearest-neighbour (48x48 grid)
Tiles/                                     every tile as its own 16x16 PNG, file name = tile name
Tiled/larchrow_dungeon.tsx                 Tiled tileset: tile names + categories, 18 animations, collision boxes,
                                           Wang corner sets "wall caps" (Dungeon wall, Crypt wall) and
                                           "pools" (Water, Acid, Lava, Chasm)
Tiled/example_map.tmx                      example map 56x34 (throne hall, prison, treasury, crypt, trap hall), 7 layers:
                                           Floor, Decals, Pools, Walls, Objects, Items, WallTops
Godot4/larchrow_dungeon/                   Godot 4 TileSet (.tres) with physics layer (collisions), 2 terrain sets
                                           (wall caps, pools), animations and a "name" custom data layer
                                           + demo_dungeon.tscn (the example map)
Palette/                                   larchrow32 palette as .png, .gpl (GIMP/Aseprite) and .hex
Previews/                                  example map 1x and 2x, animated GIF (spikes, fire vents, saws, torches)
tile_index.csv / tile_index.json           id, name, column, row, category, group, solid, animation for every tile;
                                           the JSON also lists animations, multi-tile objects and collision boxes
qa-report.json                             automatic quality check results

CONTENTS
- Floors (13, seamless): dungeon flagstones (4 variants), brick, crypt slabs, castle checker (2 each), rubble, grate, drain
- Wall caps: Wang corner autotiles in dungeon stone and crypt stone (15 pieces each)
- Wall faces in 4 styles (dungeon, mossy, crypt, castle): plain, variant, barred window, wooden door, iron gate
  (portcullis), open arch - each as upper + lower tile; 2x2 boss door
- Pools: water, acid and lava with stone rims (15 Wang pieces each, animated surface) + bottomless chasm (15 pieces),
  wooden bridges across the chasm (horizontal + vertical, 3 pieces each)
- Traps (animated): spikes (4 frames), fire vent, saw blade, rune trap; pressure plate up/down, floor levers,
  wall levers, wall button, dart trap, wall vent
- Lights (animated): wall torch, brazier, ghost brazier (blue flame), candles, skull candle
- Loot: wooden / iron / golden chests (closed + open), animated mimic, keys, coins, gems, potions, scroll, spellbook,
  crown, goblet, sword
- Storage + debris: barrels, crates, urns (also broken), rubble, straw
- Bones: skull, skull pile, scattered bones, ribcage, skeleton (2x1), skull on a pike
- Crypt: coffin (closed + open), sarcophagus, tombstone, ritual circle (2x2), altar (2x1), skull altar,
  animated orb pedestal, animated 2x2 portal
- Statues + pillars: pillar, marble pillar, broken pillar, knight statue, gargoyle, throne
- Prison: bars, cell door (locked + open), cage, hanging cage, wall chains, shackles
- Wall decor: banners (red, skull, torn), skull trophy; royal carpet (3x3 nine-slice)
- Floor decals: cobwebs (2 corners), puddle, moss, cracks, stain, floor chains
- Stairs down, stairs up (1x2), pit hole, ladder hole

HOW THE WALLS WORK (same as the Interior Tileset)
1. Floor layer: paint the floor under the whole room, including the cells under the walls.
2. WallTops layer (on top of everything): draw the wall outline with the "wall caps" terrain. Cap names end in a
   number 01-15 = corner code: top-left x1 + top-right x2 + bottom-left x4 + bottom-right x8 (set bit = wall).
   A wall runs along the tile corners, so it covers half of the tiles on each side (8px thick).
3. Walls layer: directly below every horizontal wall line put a face pair: wall_<style>_upper (row of the wall line,
   its top half is hidden under the cap) and wall_<style> below it. Swap in _window_top/_window, _door_top/_door,
   _gate_top/_gate, _arch_top/_arch, _upper_b/_b, or the 2x2 boss door (boss_door_00 01 / 10 11).
4. Pools layer: draw water / acid / lava / chasm with the "pools" terrain (same corner code, names pool_<kind>_NN and
   chasm_NN). The full tile _15 of each liquid is animated. Bridges replace chasm tiles in the same layer:
   bridge_h_left (on chasm_10) - bridge_h (chasm_15) - bridge_h_right (chasm_05); bridge_v_top (chasm_12) -
   bridge_v (chasm_15) - bridge_v_bottom (chasm_03).
5. Decals (cobwebs, carpet, ritual circle), Objects and Items (small loot, wall decor on the face tiles) in between.
Multi-tile objects: name_top/_bottom (1x2), name_l/_r (2x1), name_ji = row j, column i.

COLLISIONS
Tiles marked solid (walls, pools, chasm, furniture, chests, statues, bars) have collision boxes in Tiled (tile collision
editor) and in the Godot TileSet (physics layer 0). Wall caps, pools and the chasm use quadrant boxes that follow the
autotile shape. Floors, decals, bridges, items, wall decor, traps, stairs, doors, arches and the open cell door are
walkable; iron gates and the locked cell door block. Traps are walkable on purpose: use the tile name (custom data
"name" in Godot, property "name" in Tiled) to trigger damage in your game.

TILED (tested with the Tiled 1.12 command line tools)
Open Tiled/example_map.tmx. Keep the folder structure (the .tsx points to ../Tilesheets/larchrow_dungeon_16x16.png).

GODOT 4 (tested with Godot 4.3)
Copy the folder Godot4/larchrow_dungeon into your project root so the path is res://larchrow_dungeon/.
Open demo_dungeon.tscn, or add a TileMapLayer and set Tile Set = res://larchrow_dungeon/larchrow_dungeon.tres.
Terrain set 0 (Match Corners): Dungeon wall, Crypt wall. Terrain set 1 (Match Corners): Water, Acid, Lava, Chasm.
Godot shows 276 tiles because the extra frames of the 18 animations belong to their animated tile.
Tip: Project Settings -> Rendering -> Textures -> Default Texture Filter = Nearest.

OTHER ENGINES
Plain 16x16 grid: Unity (Sprite Mode Multiple, Grid by Cell Size 16, Filter Point, Compression None), GameMaker,
Defold, LDtk, RPG-style engines. Animation frames are next to each other in one row (name, name_f1, name_f2, ...).

ORIGIN
Every pixel was generated by Larchrow's own Python code (numpy + Pillow) from a hand-picked 32-colour palette.
No generative AI, no third-party assets, no traced or copied tiles from existing games.

LICENSE: see LICENSE.txt
