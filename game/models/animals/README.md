# Animal looks

`animals.json` goes in this folder. It holds the changes to the animals' colours, sizes and names.

1. Start the server (`cd game/server && npm start`) and open <http://localhost:8080/editor> on the same computer.
2. Change the animals, then choose **Save file**.
3. Put the downloaded `animals.json` here.
4. Build the game: `python3 game/tools/build.py` from the repository root.

To go back to the built-in looks, take the file away and build again. The file changes only how the animals look in 3D: health, speed and food are in `FAUNA` in `game/src/game.js`.
