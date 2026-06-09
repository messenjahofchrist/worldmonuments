Drop your exported monument structures here as .mcstructure files.

How to wire one up:
1. Build the monument in a creative world, then save it with:
      /structure save wm:eiffel_tower <corner1> <corner2> disk
   (the "disk" keyword exports an .mcstructure file).
2. Copy the exported .mcstructure into this folder.
   Its loadable name is the name you saved it under, e.g. "wm:eiffel_tower".
3. In BP/scripts/data/monuments.ts, set that monument's
      structureId: "wm:eiffel_tower"
   and set pos to where its origin corner should land.
4. Build, then load a FRESH world. The system runs `/structure load` once and
   places it automatically. (Placement is one-time per world - see
   wm:structuresPlaced in monuments.ts.)

Until a monument has a structureId, it shows as a name banner when you walk near it.
