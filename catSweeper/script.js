function initiateGame({width, height, minesCount}) {
    const state = {
        minesCount,
        minesLeft: minesCount,
        isGameOver: false,
        fieldsLeft: width * height,
        fields: Array.from({ length: height},  () => 
            Array(width).fill(0)
        ),
        timerStart: undefined,
        timerInterval: undefined,
    };
    return state;
}

function main() {
    const state = initiateGame({
        width: 10,
        height:12,
        mines:12,
    });
    console.log(state);
}