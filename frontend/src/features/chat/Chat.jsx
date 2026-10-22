// import Separator from '@/components/ui/Separator/Separator'
import {useState, useEffect} from 'react'
import axios from 'axios';
import HalfOneView from './HalfOneView';
import HalfTwoView from './HalfTwoView';
import HalfOneViewUser from './HalfOneViewUser';

function Chat(){
    const [channels, setChannels] = useState([]);
    const [Freinds, setFreinds] = useState([]);
    const [Messages, setMessages] = useState([]);
    const [search, setSearch] = useState(null);
    const [chatType, setChatType] = useState('user');
    const [fetchChat, setFetchChat] = useState(false);
    const [target, setTarget] = useState();
    useEffect(() => {
        async function load() {
            try {
                const { data } = await axios.get("http://localhost:8080/api/channels", {withCredentials: true});
                setChannels(data);
                console.log(data);
            } catch (err) {
                console.log(err);
            }
        }
        load();
    }, []);
    useEffect(() => {
        async function load() {
            try {
                const { data } = await axios.get("http://localhost:8080/api/friends", {withCredentials: true});
                setFreinds(data);
                console.log(data);
            } catch (err) {
                console.log(err);
            }
        }
        load();
    }, []);
    useEffect(() => {
        async function load() {
            try {
                const { data } = await axios.get(`http://localhost:8080/api/messages/${chatType}/${target}`, {withCredentials: true});
                setMessages(data);
                console.log(data);
            } catch (err) {
                console.log(err);
            }
        }
        load();
        setFetchChat(false);
    }, [fetchChat]);

    return (
        <div className="max-h-svh max-w-svw  flex h-svh" >
            <div className="w-1/3  flex flex-col overflow-y-auto bg-card">
                <div className="p-3">
                    <input
                        type="text"
                        placeholder="Search ..."
                        className="w-full rounded-sm bg-card border border-border
                        px-4 py-2 text-sm text-foreground
                        outline-none focus:border-primary focus:border-2 transition"
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className='flex justify-center items-center w-full border-y-1 '> {/*shrink-0*/}
                    <p 
                    className={`transition-colors duration-500 min-w-1/2  text-muted-foreground h-8 flex justify-center items-center hover:text-foreground ${
                        chatType == 'user' ? "!text-primary-foreground bg-primary rounded-r-sm" : null
                    }`}
                    onClick={() => setChatType('user')}>
                        User Chat
                    </p>
                    <p 
                    className={`transition-colors duration-500 min-w-1/2 text-muted-foreground h-8 flex justify-center items-center hover:text-foreground ${
                        chatType == 'channel' ? " !text-primary-foreground bg-primary rounded-l-sm" : null
                    }`}
                    onClick={() => setChatType('channel')}>
                        Channel Chat
                    </p>
                </div>
                {
                    chatType == "channel" && 
                    channels
                    .filter((v) => !search || v.channel_name.toLowerCase().includes(search.toLowerCase()))
                    .map((v) => <HalfOneView data={v} key={v.id} onClick={() => {setFetchChat(true); setTarget(v.id)}}/>)
                }
                {
                    chatType == "user" && 
                    Freinds
                    .filter((v) => !search || v.freind_name.toLowerCase().includes(search.toLowerCase()))
                    .map((v) => <HalfOneViewUser data={v} key={v.id} onClick={() => {setFetchChat(true); setTarget(v.freind_id)}}/>)
                }
            </div>


            <div className="w-full h-full "> {/*overflow-y-auto*/}
                <HalfTwoView data={Messages} chatType={chatType} target={target}/>
            </div>
        </div>
    )
}

export default Chat;