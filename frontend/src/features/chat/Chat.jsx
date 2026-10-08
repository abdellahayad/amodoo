import {Separator} from '@/components/ui/separator'
import {useState, useEffect} from 'react'
import axios from 'axios';

function Chat(){
    const [channels, setChannels] = useState([]);
    const [fetched, setFetched] = useState(false);
    useEffect(() => {
        async function load() {
            try {
                const { data } = await axios.get("api/channels", {withCredentials: true});
                setChannels(data);
                // console.log(data);
                console.log(channels);
                setFetched(true);

                // setFetched
            } catch (err) {
                console.log(err);
            }
        }
        load();
    }, [fetched]);

    return (
        <div className="max-h-svh max-w-svw bg-red-500 flex h-svh" >
            <div className="w-1/3 bg-green-600 flex flex-col overflow-y-auto">first div
                <p>user</p><Separator/>
            </div>
            <div className="bg-blue-500 w-full overflow-y-auto">second div</div>
        </div>
    )
}

export default Chat;