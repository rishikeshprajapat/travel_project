const mongoose = require('mongoose');
const initData = require("./data.js");   // yahan se array aa raha hai
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlist";

main()
  .then(() => {
    console.log("Db is connected ✅");
    initDB();  // optional: yahan call bhi kar sakte ho
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  // Step 1: Purana data delete kar do
  await Listing.deleteMany({});
  console.log("Old data deleted 🗑️");

  // Step 2: Har object me owner field add karo
  const updatedData = initData.map((obj) => ({
    ...obj,
    owner: "690761aaf60e07415cd7d66d",  // valid ObjectId
  }));

  // Step 3: Insert updated data
  await Listing.insertMany(updatedData);
  console.log("Data was initialized ✅");
};

module.exports = { main, initDB };


// const initDB = async () => {
//   await Listing.deleteMany({});   // ✅ पहले सब delete कर देगा
//   initDB.data=initDB.data.map((obj)=>({...obj,owner:"6906e26c326ddf2053cf3a52'"}))
//   await Listing.insertMany(initData);  // ✅ फिर नया insert करेगा
//   console.log("Data was initialized ✅");   //init> node index.js--for show database==>>initialized
  
// };