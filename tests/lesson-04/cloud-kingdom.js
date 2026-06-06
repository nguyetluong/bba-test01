// Khai báo

const playerName = "Mario";
const currentLives = 3;
const level1 = 25;
const level2 = 30;
const level3 = 45;

const tongCoin = (level1 + level2 + level3);
const giaTriTrungBinh = (tongCoin / 3);

console.log(`Tổng coin: ${tongCoin}`);
console.log(`Giá trị trung bình: ${giaTriTrungBinh}`);
console.log(`số coin dư: ${tongCoin % 3}`);

