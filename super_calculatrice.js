* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    scroll-behavior: smooth;
}

body {
    min-height: 100vh;
    min-height: 100svh;
    padding: 20px 16px;
    display: flex;
    align-items: center;
    flex-direction: column;
    background: rgba(11, 11, 11, 0.8);
}

#titre {
    max-width: 100%;
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    color: wheat;
    font-family: "Chivo Mono", monospace;
    font-size: clamp(1rem, 4vw, 1.3rem);
}

#titre span {
    color: rgb(35, 13, 236);
    font-size: 2em;
    font-weight: 600;
    font-style: italic;
}

#titre #js {
    width: auto;
    min-width: 2.1em;
    height: auto;
    margin-left: 5px;
    padding: 0 4px;
    border-radius: 2px;
    background: rgb(232, 250, 30);
    color: black;
    font-family: "Chivo Mono", monospace;
    font-size: 2em;
    font-weight: 600;
    font-style: italic;
    text-align: center;
}

.superCalc {
    width: min(100%, 480px);
    height: clamp(420px, 72svh, 670px);
    margin: 0 auto;
    padding: 5px;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-template-rows: minmax(76px, 1.25fr) repeat(5, minmax(48px, 1fr));
    grid-template-areas:
        "scren scren scren scren"
        "ac div mlt del"
        "sept huit nef moins"
        "qtre cinq six plus"
        "un deux trois pourct"
        "virgil zero equal equal";
    gap: clamp(5px, 1.5vw, 10px);
    background: transparent;
    color: aliceblue;
}

button {
    min-width: 0;
    border: 0;
    background: rgba(0, 1, 0, 0.31);
    color: white;
    font-family: "Chivo Mono", monospace;
    font-size: clamp(1.4rem, 8vw, 3rem);
    cursor: pointer;
    touch-action: manipulation;
}

.number,
.operator,
#ac,
#del,
#virgil,
#equal {
    border-radius: 50%;
}

.operator {
    color: rgb(36, 13, 247);
}

#mySc {
    grid-area: scren;
    min-width: 0;
    margin: 5px;
    padding: 5px;
    display: flex;
    align-items: end;
    justify-content: end;
    overflow: hidden;
    background: white;
    color: black;
    font-family: "Chivo Mono", monospace;
    font-size: clamp(1.4rem, 6vw, 2rem);
    text-overflow: ellipsis;
    white-space: nowrap;
}

#ac {
    grid-area: ac;
    color: rgb(239, 1, 1);
}

#del {
    grid-area: del;
    display: flex;
    align-items: center;
    justify-content: center;
}

img {
    width: min(50px, 55%);
    height: auto;
    background: none;
}

#setp {
    grid-area: sept;
}

#virgil {
    grid-area: virgil;
}

#equal {
    grid-area: equal;
    background: rgb(59, 40, 236);
}

#mlt {
    grid-area: mlt;
}

#moins {
    grid-area: moins;
}

#div {
    grid-area: div;
}

#zero {
    grid-area: zero;
}

#pourcentage {
    grid-area: pourct;
}

#un {
    grid-area: un;
}

#deux {
    grid-area: deux;
}

#trois {
    grid-area: trois;
}

#quatre {
    grid-area: qtre;
}

#cinq {
    grid-area: cinq;
}

#six {
    grid-area: six;
}

#huit {
    grid-area: huit;
}

#nef {
    grid-area: nef;
}

@media (max-width: 360px) {
    body {
        padding-right: 10px;
        padding-left: 10px;
    }

    .superCalc {
        height: clamp(390px, 68svh, 560px);
        grid-template-rows: minmax(68px, 1.25fr) repeat(5, minmax(44px, 1fr));
        gap: 5px;
    }
}

@media (max-height: 520px) and (orientation: landscape) {
    body {
        padding-top: 10px;
        padding-bottom: 10px;
    }

    .superCalc {
        height: auto;
        min-height: 390px;
    }
}
