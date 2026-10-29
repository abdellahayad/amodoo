import {useState, useEffect} from 'react'
import axios from 'axios';
import HalfOneView from './HalfOneView';
import HalfTwoView from './HalfTwoView';
import HalfOneViewUser from './HalfOneViewUser';

import { useAuth } from '../auth/AuthContext';
import { Navigate } from 'react-router-dom';

function getCsrfToken() {
  const match = document.cookie.match(/XSRF-TOKEN=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

async function prepareCsrf() {
    await axios.get('/sanctum/csrf-cookie', {
        withCredentials: true,
    });

    return getCsrfToken();
}

function Chat(){
    const [channels, setChannels] = useState(null);
    const [Freinds, setFreinds] = useState(null);
    const [Messages, setMessages] = useState(null);
    const [search, setSearch] = useState(null);
    const [chatType, setChatType] = useState('user');
    const [fetchChat, setFetchChat] = useState(false);
    const [target, setTarget] = useState();
    const [responsive, setResponsive] = useState("list"); // list chat


    
    const { user } = useAuth();
    if (!user)
        return <Navigate to="/login" replace />;

    useEffect(() => {
        async function load() {
            try {
                const token = await prepareCsrf();
                const { data } = await axios.get("/api/channels", {
                    withCredentials: true,
                    headers: { 'X-XSRF-TOKEN': token },
                });
                setChannels(data);
                console.log("channel " + token);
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
                const token = await prepareCsrf();
                const { data } = await axios.get("/api/friends", {
                    withCredentials: true,
                    headers: { 'X-XSRF-TOKEN': token }
                });
                setFreinds(data);
                console.log("user ",  + token);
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
                const token = await prepareCsrf();
                const { data } = await axios.get(`/api/messages/${chatType}/${target}`, {
                    withCredentials: true,
                    headers: { 'X-XSRF-TOKEN': token }
                });
                setMessages(data);
                console.log(data);
            } catch (err) {
                console.log(err);
            }
        }
        if (fetchChat)
            load();
        setFetchChat(false);
    }, [fetchChat]);

    return (
        <div className="max-h-svh max-w-svw  flex h-svh" >
            <div className={`flex-col overflow-y-auto bg-card shadow-md border-r w-full sm:w-1/3
                    ${responsive === 'list' ? 'block' : 'hidden sm:block'}`}
            >
                <div className="p-3">
                    <input
                        type="text"
                        placeholder="Search ..."
                        className="w-full shadow-md rounded-sm bg-card border border-border 
                        px-4 py-2 text-sm text-foreground
                        outline-none focus:border-primary focus:border transition"
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className='flex justify-center items-center max-w-full m-2 shadow-md bg-gray-300/30 rounded-md'>
                    <button
                    className={`transition min-w-1/2 rounded-md  text-muted-foreground h-8 flex justify-center items-center hover:text-foreground ${
                        chatType == 'user' ? "shadow-md  bg-primary text-card" : "bg-card/20"
                    }`}
                    onClick={() => setChatType('user')}>
                        User Chat
                    </button>
                    <button 
                    className={`transition  min-w-1/2 rounded-md text-muted-foreground h-8 flex justify-center items-center hover:text-foreground ${
                        chatType == 'channel' ? "shadow-md  bg-primary text-card" : "bg-card/20"
                    }`}
                    onClick={() => setChatType('channel')}>
                        Channel Chat
                    </button>
                </div>
                {
                    chatType == "channel" && channels &&
                    channels
                    .filter((v) => !search || v.channel_name.toLowerCase().includes(search.toLowerCase()))
                    .map((v) => <HalfOneView data={v} key={v.id} onClick={() => {setFetchChat(true); setTarget(v.id); setResponsive("chat")}}/>)
                }
                {
                    chatType == "user" && Freinds &&
                    Freinds
                    .filter((v) => !search || v.freind_name.toLowerCase().includes(search.toLowerCase()))
                    .map((v) => <HalfOneViewUser data={v} key={v.id} onClick={() => {setFetchChat(true); setTarget(v.freind_id); setResponsive("chat")}}/>)
                }
                {/* <button  onClick={() => {setResponsive("chat")}}>click</button> */}
            </div>


            <div className={`relative w-full h-full
                ${responsive === 'chat' ? 'block' : 'hidden sm:block'}`}
            >
                <img src="../../../public/images/menu1.png" className='absolute top-2 right-2 w-9 h-9 p-1 shadow-md  bg-primary/70 rounded-md sm:hidden' alt="menu" 
                    onClick={() => {responsive == 'chat'? setResponsive("list") : setResponsive('chat')}}
                />
                {
                    Messages  && 
                    <HalfTwoView data={Messages} chatType={chatType} target={target}/>
                }

                    {/* <HalfTwoView data={Messages} chatType={chatType} target={target}/>  */}
            </div>
        </div>
    )
}

export default Chat;