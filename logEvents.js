// Event Emitters
//Build in module path, fs
// const path = require ('path');
const fsPromises = require("fs").promises;

const logEvents = async (message) => {
  console.log("EVENTS");
  const msg  = `${message} \t this is my node tutorial`
  console.log(msg)
};


try {
  const age = 14;

  if (age > 18) 
  {
    await fsPromises.console.log('You are not adult')
  }
   await fsPromises.console.log("You are adult");

} catch(err) {
    console.error("you got error", err)
}
module.exports = {
    logEvents }