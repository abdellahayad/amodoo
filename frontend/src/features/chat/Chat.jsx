import { useState, useEffect, useContext } from 'react'
import axios from 'axios';
import HalfOneView from './HalfOneView';
import HalfTwoView from './HalfTwoView';
import HalfOneViewUser from './HalfOneViewUser';
// import Echo from "../../services/Echo"
import { useAuth } from '../auth/AuthContext';
import { Navigate } from 'react-router-dom';
import Echo from "../../services/Echo"
import { UsersStatusContext } from '../../context/UsersStatusContext';
function Chat() {

    const [channels, setChannels] = useState([]);
    const [Friends, setFriends] = useState([]);
    const [Messages, setMessages] = useState(null);
    const [search, setSearch] = useState('');
    const [chatType, setChatType] = useState('user');
    const [fetchChat, setFetchChat] = useState(false);
    const [target, setTarget] = useState();
    const [newMessae, setNewMessage] = useState(null);
    const [responsive, setResponsive] = useState("list");
    const [metadata, setMetadata] = useState([]);
    const [focused, setFocused] = useState(-1);
    const { usersStatus } = useContext(UsersStatusContext);
    const { user } = useAuth();
    if (!user)
        return <Navigate to="/login" replace />;

    function isUserOnline(userId) {
        if (!usersStatus)
            return false;
        for (let i = 0; i < usersStatus.length; i++)
            if (usersStatus[i].userId == userId)
                return true;
        return false;
    }
    useEffect(() => {

        if (target === undefined) return;
        let channel = `group_chat.${target}`;
        if (chatType === "user") {
            let arr = [user.id, target].sort((A, B) => A - B);
            console.log("arr=> ", arr);
            channel = `chat.${arr[0]}.${arr[1]}`;
        }

        Echo.private(channel).listen("broadcastMessage", (e) => {
            setNewMessage(e);
        });

        return () => {
            Echo.leave(channel);
        }
    }, [target])

    useEffect(() => {
        async function load() {
            try {
                const { data } = await axios.get("/api/channels", {
                    withCredentials: true,
                });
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
                const { data } = await axios.get("/api/friends", {
                    withCredentials: true,
                });
                setFriends(data);
                console.log("user ", + token);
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
                const { data } = await axios.get(`/api/messages/${chatType}/${target}`, {
                    withCredentials: true,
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

    // function listenToTheChannel() {
    //     if (target === undefined && fetchChat === false)
    //         return;
    //     console.log("target, ", target);
    //     let channel = `group_chat.${target}`;
    //     if (chatType === "user") {
    //         let arr = [user.id, target].sort();
    //         channel = `chat.${arr[0]}.${arr[1]}`;
    //     }
    //     // const { leaveChannel, leave, stopListening, listen } = useEcho(
    //     //     channel,
    //     //     "broadcastMessage",
    //     //     (e) => {
    //     //         // if (e.sender_id !== user.id) setData((prev) => [...prev, e]);
    //     //     },
    //     // );
    // }

    // if (oldTarget != target) {
    //     listenToTheChannel();
    //     setOldTarget(target);
    // }


    const q = search.toLowerCase();
    const channelList = (channels || []).filter((v) => !q || v.channel_name.toLowerCase().includes(q));
    const friendList = (Friends || []).filter((v) => !q || v.friend_name.toLowerCase().includes(q));

    const isLoaded =
        (chatType === "channel" && channels !== null) ||
        (chatType === "user" && Friends !== null);
    const currentList = chatType === "channel" ? channelList : friendList;


    return (
        <div className="h-svh max-w-svw  flex" >
            <div className={`flex-col overflow-y-auto bg-card shadow-md border-r w-full md:w-1/3
                    ${responsive === 'list' ? 'block' : 'hidden md:block'}`}
            >
                <div className="px-5 pt-5 pb-3">
                    <h1 className="text-xl">Messages</h1>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                        {chatType === 'user' ? 'Talk with your friends' : 'Join the conversation in channels'}
                    </p>
                </div>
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
                        className={`transition duration-500 min-w-1/2 rounded-md  text--gray-300 h-8 flex justify-center items-center  ${chatType == 'user' ? "shadow-md  bg-primary text-card" : "bg-card/20"
                            }`}
                        onClick={() => { setChatType('user'); setFocused(-1); }}>
                        Friends
                    </button>
                    <button
                        className={`transition duration-500  min-w-1/2 rounded-md text--gray-300 h-8 flex justify-center items-center  ${chatType == 'channel' ? "shadow-md  bg-primary text-card" : "bg-card/20"
                            }`}
                        onClick={() => { setChatType('channel'); setFocused(-1) }}>
                        Channels
                    </button>
                </div>
                {chatType === "channel" &&
                    channelList.map((v) => (
                        <HalfOneView data={v} key={v.id} focused={focused}
                            onClick={() => { setFetchChat(true); setTarget(v.id); setResponsive("chat"); setMetadata(v); setFocused(v.id) }} />
                    ))}
                {chatType === "user" &&
                    friendList.map((v) => (
                        <HalfOneViewUser data={v} key={v.id} focused={focused} online={isUserOnline(v.friend_id)}
                            onClick={() => { setFetchChat(true); setTarget(v.friend_id); setResponsive("chat"); setMetadata(v); setFocused(v.friend_id) }} />
                    ))}
                {
                    isLoaded && currentList.length === 0 &&
                    (
                        <div className="flex flex-col items-center px-6 py-14 text-center">
                            <div className="mb-3 grid size-12 place-items-center rounded-full bg-accent text-accent-foreground">
                                <img src="../../../public/images/search.png" className="size-6" />
                            </div>
                            <p className="text-md font-medium text-foreground">
                                {search ? 'No results found' : chatType === 'user' ? 'No friends yet' : 'No channels yet'}
                            </p>
                            <p className="mt-1 text-sm text-muted-foreground">
                                {search ? 'Try a different name.' : 'Your conversations will show up here.'}
                            </p>
                        </div>
                    )}
                {/* <button  onClick={() => {setResponsive("chat")}}>click</button> */}
            </div>


            <div className={`relative w-full h-full
                ${responsive === 'chat' ? 'block' : 'hidden md:block'}`}
            >
                <img src="../../../public/images/menu1.png" className='absolute top-2 right-2 w-9 h-9 p-1 shadow-md  bg-primary/70 rounded-md md:hidden' alt="menu"
                    onClick={() => { responsive == 'chat' ? setResponsive("list") : setResponsive('chat') }}
                />
                {Messages ? (
                    <HalfTwoView data={Messages} chatType={chatType} target={target} newMessage={newMessae} metadata={metadata} />
                ) : (
                    <div className="hidden md:flex flex-1 flex-col items-center justify-center px-8 text-center h-full">
                        <div className="mb-5 grid size-20 place-items-center rounded-xl from-primary bg-primary text-primary-foreground shadow-xl shadow-primary/50">
                            <img src="../../../public/images/chat.png" className="size-9" />
                        </div>
                        <h2 className="text-lg">Select a conversation</h2>
                        <p className="mt-1 max-w-xs text-sm text-muted-foreground">
                            Pick a friend or a channel from the left to start chatting.
                        </p>
                    </div>
                )}

                {/* <HalfTwoView data={Messages} chatType={chatType} target={target}/>  */}
            </div>
        </div>
    )
}

export default Chat;