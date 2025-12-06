// evenst are class not a module like path now importing class it is a class so it will be in pascal case
const EventEmitters = require ('events')
//now there will be class intances
const emitter = new EventEmitters()
// Now there should be a listener and a emitter 

// listener, we can use on adn addListener both are same and once is that you want to listen only once time after that no need to trigger 
emitter.on('greet', (profile) => {
    console.log(`Hi I am ${profile.name} and i am ${profile.age} and ${profile.profession}`)
})
//emitter is a event that is going to trigger\

emitter.emit('greet', {name: "Laiba", profession: "Developer", age: 23})

module.exports = {
    EventEmitters
}