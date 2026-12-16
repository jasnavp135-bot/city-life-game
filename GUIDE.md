# City Life 3D: multiplayer guide

## Run it on your computer
1. Install Node.js (LTS) from nodejs.org.
2. Unzip this folder and open a terminal inside it.
3. Run `npm install`, then `npm start`.
4. Open http://localhost:3000 in two browser windows, side by side.

On phones on the same Wi-Fi, open http://YOUR-COMPUTER-IP:3000.

## Play over the internet (Render)
1. Put these files in a GitHub repository.
2. On render.com choose New > Web Service and pick the repository.
3. Build command: `npm install`. Start command: `npm start`.
4. Share the address Render gives you. Free servers may sleep when idle.

## Rooms and names
Add them to the address: `?room=friends&name=Ravi`. Only people in the same room see each other.

## What is shared
Player positions, walking and driving. Money, traffic, pedestrians, missions, weapons and weather stay separate on each device. Planes and other vehicles appear to others as a simple car.
Anyone who knows the room name can join, and positions are not checked for cheating.
