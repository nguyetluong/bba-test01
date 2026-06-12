// Bài 1
// Khai báo mảng characters

const characters = [
    {
        name: 'Mario',
        level: 1,
        health: 100
    },
    {
        name: 'Luigi',
        level: 2,
        health: 200
    },
    {
        name: 'Peach',
        level: 3,
        health: 300
    },
    {
        name: 'Yoshi',
        level: 4,
        health: 400
    },
    {
        name: 'Phong',
        level: 5,
        health: 500
    }
];
// dùng map() tạo mảng charactersPowerUp

const charactersPowerUp = characters.map(char => ({
    name: char.name.toUpperCase(),
    level: char.level * 2,
    health: char.health * 3
}));

console.log(charactersPowerUp);

// hàm filter để lọc ra các phần tử có chỉ số health > 1000. Đặt tên mảng mới lọc được này là “possibleWinners”

const possibleWinners = charactersPowerUp.filter(charPu =>
    charPu.health > 1000
);

console.log(possibleWinners);

// Bài 2: Tạo hàm printLeaderboard
//Nhận vào tham số: player các mảng object


const players = [
    { name: "Mario", score: 1000 },
    { name: "Luigi", score: 900 },
    { name: "Peach", score: 850 },
    { name: "Yoshi", score: 800 },
    { name: "Phong", score: 500 }
];

function printLeaderboard(players) {

    players.sort((a, b) => b.score - a.score);

    for (let i = 0; i < players.length; i++) {

        let medal = "";

        if (i === 0) {
            medal = "🥇";
        } else if (i === 1) {
            medal = "🥈 ";
        } else if (i === 2) {
            medal = "🥉 ";
        }

        console.log(`${medal}${i + 1}. ${players[i].name} - ${players[i].score} pts`
        );
    }
}

printLeaderboard(players);
