import Echo from "laravel-echo";
import Pusher from 'pusher-js';

const EchoInstance = new Echo({
    broadcaster: 'reverb',
    key: "uhhn97ispchryierebri",
    wsHost: "localhost",
    wsPort: 8080,
    wssPort: 8080,
})

export default EchoInstance;