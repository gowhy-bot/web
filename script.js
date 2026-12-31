// GoWhy video catalog. Add a new object at the TOP of this list when a video airs.
const VIDEOS = [
  {
    n: "16", category: "engines", categoryLabel: "Engines",
    title: "Inside an Electric Car Motor: 20,000 RPM, One Moving Part",
    blurb: "No pistons, no crankshaft — one main assembly spins, in some designs past 20,000 rpm. The inverter turns battery DC into three-phase AC, copper stator windings make a rotating magnetic field, and the permanent-magnet rotor locks in step; lift off, and the same motor becomes a generator.",
    thumb: "https://i.ytimg.com/vi/2hI6oTh56Zc/hqdefault.jpg",
    url: "https://youtu.be/2hI6oTh56Zc"
  },
  {
    n: "15", category: "engines", categoryLabel: "Engines",
    title: "Inside a Diesel Engine: No Spark Plugs, Just Pressure",
    blurb: "A diesel has no spark plugs — nothing lights the fuel. The piston squeezes air alone to roughly a sixteenth of its volume, heating it past 500°C, then an injector fires in a fine mist of diesel that ignites in the hot air itself.",
    thumb: "https://i.ytimg.com/vi/gBTQTJ3k5LE/hqdefault.jpg",
    url: "https://youtu.be/gBTQTJ3k5LE",
    shorts: "https://youtube.com/shorts/siXkIT9jAJI"
  },
  {
    n: "14", category: "engineering", categoryLabel: "Engineering",
    title: "Inside an Elevator: The Cable Is Not What Saves You",
    blurb: "Cut the cable and it falls — that is the fear. But a modern elevator hangs from several steel ropes, balanced by a counterweight carrying the car plus about half its rated load, and if it ever overspeeds a governor triggers safety gear that wedges into the guide rails.",
    thumb: "https://i.ytimg.com/vi/i-4pmTdvAcU/hqdefault.jpg",
    url: "https://youtu.be/i-4pmTdvAcU",
    shorts: "https://youtube.com/shorts/B9EVe1KzkIc"
  },
  {
    n: "13", category: "energy", categoryLabel: "Energy",
    title: "Inside a Nuclear Reactor: Steam From Split Atoms",
    blurb: "Split atoms heat water to about 300°C — yet it never boils, held liquid by 155 bar of pressure. That sealed loop hands its heat to a second loop, and the steam that spins the turbine is just steam: the cooling-tower cloud is not smoke, and it is not radioactive.",
    thumb: "https://i.ytimg.com/vi/9YZuhIgGH6c/hqdefault.jpg",
    url: "https://youtu.be/9YZuhIgGH6c",
    shorts: "https://youtube.com/shorts/QX5enQvI3kY"
  },
  {
    n: "12", category: "air", categoryLabel: "Air",
    title: "How a Drone Actually Flies: Four Motors, No Wings",
    blurb: "No wings, no tail, and no way to glide — stop the motors and it drops like a stone. Four brushless motors spinning in opposite pairs, corrected non-stop by its flight controller, turn controlled falling into flight.",
    thumb: "https://i.ytimg.com/vi/tij-uZberWg/hqdefault.jpg",
    url: "https://youtu.be/tij-uZberWg",
    shorts: "https://youtube.com/shorts/tM95Jut1RVc"
  },
  {
    n: "11", category: "body", categoryLabel: "Body",
    title: "Inside Your Heart: 100,000 Beats a Day, No Rest",
    blurb: "A fist-sized muscle that started beating before you were born and has not stopped since — four chambers, one-way valves, and its own electrical pacemaker, moving roughly five litres of blood a minute at rest.",
    thumb: "https://i.ytimg.com/vi/rR12HAcQ3lI/hqdefault.jpg",
    url: "https://youtu.be/rR12HAcQ3lI",
    shorts: "https://youtube.com/shorts/-okRPwQKY5A"
  },
  {
    n: "10", category: "home", categoryLabel: "Home",
    title: "Inside a Refrigerator: It Doesn't Make Cold, It Moves Heat",
    blurb: "Your fridge never manufactures cold. A sealed loop of refrigerant boils inside the freezer, gets squeezed hot by the compressor, and dumps your food's heat out the back into the kitchen.",
    thumb: "https://i.ytimg.com/vi/P3i_JrKqE7Y/hqdefault.jpg",
    url: "https://youtu.be/P3i_JrKqE7Y",
    shorts: "https://youtube.com/shorts/xbWJ3x2y-U4"
  },
  {
    n: "09", category: "space", categoryLabel: "Space",
    title: "Inside the James Webb Telescope: It Sees Back in Time",
    blurb: "A gold mirror, a sunshield the size of a tennis court, and a camera chilled to −266°C — parked 1.5 million kilometres from Earth, catching infrared light from galaxies that lit up over 13 billion years ago.",
    thumb: "https://i.ytimg.com/vi/SqpPssAHiug/hqdefault.jpg",
    url: "https://youtu.be/SqpPssAHiug",
    shorts: "https://youtube.com/shorts/teAnEE0w0Uc"
  },
  {
    n: "08", category: "earth", categoryLabel: "Earth",
    title: "Inside a Volcano: The Mountain Is a Pressure Cooker",
    blurb: "Rock melts at about 1,200°C under your feet — but what makes a volcano explode is not the fire. It is the gas, fizzing like soda in a shaken bottle.",
    thumb: "https://i.ytimg.com/vi/e72R_oqn8qk/hqdefault.jpg",
    url: "https://youtu.be/e72R_oqn8qk",
    shorts: "https://youtube.com/shorts/I6COvytvw40"
  },
  {
    n: "07", category: "science", categoryLabel: "Science",
    title: "Inside an MRI Machine: 30,000x Earth's Magnet",
    blurb: "No radiation, just a superconducting magnet frozen at −269°C, lining up the hydrogen atoms in your body and listening for their echoes.",
    thumb: "https://i.ytimg.com/vi/RLBlyXqqEYY/hqdefault.jpg",
    url: "https://youtu.be/RLBlyXqqEYY",
    shorts: "https://youtube.com/shorts/PaZUVDyhTvk"
  },
  {
    n: "06", category: "sea", categoryLabel: "Sea",
    title: "Inside an Aircraft Carrier: 0 to 265 km/h in Under 3 Seconds",
    blurb: "Electromagnetic catapults, arresting wires, and a floating airfield that launches jets in under three seconds.",
    thumb: "https://i.ytimg.com/vi/HKxdfl1XYfg/hqdefault.jpg",
    url: "https://youtu.be/HKxdfl1XYfg",
    shorts: "https://youtube.com/shorts/yR0iYzPh-CE"
  },
  {
    n: "05", category: "space", categoryLabel: "Space",
    title: "Inside a Space Station: 16 Sunrises Every Day",
    blurb: "Life at 28,000 km/h: how the station recycles air and water, and why the crew sees sixteen sunrises a day.",
    thumb: "https://i.ytimg.com/vi/K2VJtwMLS-A/hqdefault.jpg",
    url: "https://youtu.be/K2VJtwMLS-A",
    shorts: "https://youtube.com/shorts/rM-_b0Amslc"
  },
  {
    n: "04", category: "space", categoryLabel: "Space",
    title: "How a Rocket Engine Actually Works",
    blurb: "650 kilograms of propellant a second, squeezed into 300 bar. Inside the most violent controlled explosion we fly.",
    thumb: "https://i.ytimg.com/vi/fjL4qELCkNY/hqdefault.jpg",
    url: "https://youtu.be/fjL4qELCkNY",
    shorts: "https://youtube.com/shorts/xUkGT27t-kc"
  },
  {
    n: "03", category: "air", categoryLabel: "Air",
    title: "How a Helicopter Actually Flies",
    blurb: "Blade tips at 800 km/h, a tail rotor fighting torque, and the autorotation trick that lands it with a dead engine.",
    thumb: "https://i.ytimg.com/vi/zzvRKnmbJYY/hqdefault.jpg",
    url: "https://youtu.be/zzvRKnmbJYY",
    shorts: "https://youtube.com/shorts/Hg_hvuH9sBc"
  },
  {
    n: "02", category: "sea", categoryLabel: "Sea",
    title: "Why a Submarine Doesn't Get Crushed",
    blurb: "Forty times surface pressure is trying to fold the hull. The pressure hull, ballast tanks, and trim system fight back.",
    thumb: "https://i.ytimg.com/vi/HmM4JeV8PnA/hqdefault.jpg",
    url: "https://youtu.be/HmM4JeV8PnA",
    shorts: "https://youtube.com/shorts/PqY41xV3iAE"
  },
  {
    n: "01", category: "air", categoryLabel: "Air",
    title: "How a Jet Engine Actually Works",
    blurb: "Ninety percent of the air never burns. Cut open the fan, compressor, combustor, and turbine to see where thrust comes from.",
    thumb: "https://i.ytimg.com/vi/DfJ8d7fmqZg/hqdefault.jpg",
    url: "https://youtu.be/DfJ8d7fmqZg",
    shorts: "https://youtube.com/shorts/UGYSNoVwruU"
  }
];

const grid = document.getElementById("grid");
const empty = document.getElementById("empty");
const searchInput = document.getElementById("search");
let activeFilter = "all";

function cardHTML(v) {
  const shortsBtn = v.shorts
    ? `<a href="${v.shorts}" target="_blank" rel="noopener">Watch the Short</a>`
    : "";
  return `
  <article class="card">
    <a class="thumb" href="${v.url}" target="_blank" rel="noopener" aria-label="Watch: ${v.title}">
      <img src="${v.thumb}" alt="Thumbnail: ${v.title}" loading="lazy">
      <span class="play" aria-hidden="true"><span>&#9654;</span></span>
    </a>
    <div class="card-body">
      <span class="meta">Episode ${v.n} · ${v.categoryLabel}</span>
      <h3><a href="${v.url}" target="_blank" rel="noopener">${v.title}</a></h3>
      <p>${v.blurb}</p>
      <div class="card-links">
        <a href="${v.url}" target="_blank" rel="noopener">Watch video</a>
        ${shortsBtn}
      </div>
    </div>
  </article>`;
}

function render() {
  const q = searchInput.value.trim().toLowerCase();
  const shown = VIDEOS.filter(v => {
    const inFilter = activeFilter === "all" || v.category === activeFilter;
    const inSearch = !q || (v.title + " " + v.blurb + " " + v.categoryLabel).toLowerCase().includes(q);
    return inFilter && inSearch;
  });
  grid.innerHTML = shown.map(cardHTML).join("");
  empty.hidden = shown.length > 0;
}

document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(c => c.classList.remove("is-active"));
    chip.classList.add("is-active");
    activeFilter = chip.dataset.filter;
    render();
  });
});
searchInput.addEventListener("input", render);
render();
