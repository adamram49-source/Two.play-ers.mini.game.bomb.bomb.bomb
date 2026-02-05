import { ref, set, get, onValue, update }
board.innerHTML = "";
for (let i = 0; i < 18; i++) {
const c = document.createElement("div");
c.className = "circle";
c.onclick = () => clickHandler(i, c);
board.appendChild(c);
}
}


function bombPhase(data) {
nameScreen.classList.add("hidden");
board.classList.remove("hidden");


const myTurn = data.turn === playerId;
status.innerText = myTurn
? `תור ${data.names[playerId]} לבחור פצצות`
: `תור ${data.names[data.turn]} לבחור פצצות`;


createBoard((i, el) => {
if (!myTurn || localBombs.length >= 3) return;


localBombs.push(i);
el.style.background = "red";


if (localBombs.length === 3) {
update(gameRef, {
[`bombs/${playerId}`]: localBombs,
[`bombsPlaced/${playerId}`]: true,
turn: playerId === "p1" ? "p2" : "p1",
phase:
data.bombsPlaced.p1 && playerId === "p2"
? "play"
: "bombs"
});
}
});
}


function playPhase(data) {
hearts.classList.remove("hidden");


localHearts = data.hearts[playerId];
hearts.innerText = "❤".repeat(localHearts);


const enemy = playerId === "p1" ? "p2" : "p1";
const myTurn = data.turn === playerId;


status.innerText = myTurn
? `תור ${data.names[playerId]} לבחור עיגול אויב`
: `תור ${data.names[data.turn]} לבחור עיגול אויב`;


createBoard((i, el) => {
if (!myTurn) return;


const hit = data.bombs?.[enemy]?.includes(i);


if (hit) {
el.style.background = "black";
update(gameRef, {
[`hearts/${playerId}`]: data.hearts[playerId] - 1
});
} else {
el.style.background = "green";
}


update(gameRef, { turn: enemy });
});
}
