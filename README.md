<img width="1200" height="750" alt="The Weatherbox turning a full circle: e-ink screen, side, magnet back, and round again" src="weather_box/docs/spin.webp" />

A XIAO ESP32-C3 sits on Seeed's ePaper driver board with a 4.26" e-ink screen and an 1800 mAh LiPo, in a 3D-printed case.

Once an hour it wakes up, pulls a little JSON from a Cloudflare Worker, draws it and goes back to sleep. The Worker averages the PurpleAir sensors within 5 mi and gets temp and rain from Open-Meteo.

<img width="1600" height="1280" alt="Screenshot 2026-12-09 at 6 57 15 PM" src="https://github.com/user-attachments/assets/ca97a62f-d7b9-4134-aaf2-ca1ea22afbbf" />
<img width="1600" height="1280" alt="Parts: the carrier, front shell, board, battery, antenna, and e-ink panel" src="weather_box/docs/process-01.webp" />
<img width="1600" height="1280" alt="The board and battery on the printed carrier" src="weather_box/docs/process-02.webp" />
<img width="1600" height="1280" alt="The carrier, ready to drop in behind the screen" src="weather_box/docs/process-03.webp" />
<img width="1600" height="1280" alt="Inside the shell: battery, board, and antenna strapped in" src="weather_box/docs/process-04.webp" />
<img width="1600" height="1280" alt="The finished Weatherbox showing the weather and air quality" src="weather_box/docs/process-05.webp" />



