<?php

namespace App\Events;

use App\Models\ChannelMembers;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PresenceChannel;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class broadcastMessage implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    /**
     * Create a new event instance.
     */
    public $body;
    public $type_of_chat;
    public $receiver_channel_id;
    public $receiver_user_id;
    public $sender_id;
    public $avatar;
    public $username;
    public int $userId;

    public int $id;

    public function broadcastAs(): string
    {
        if ($this->receiver_channel_id)
            return "group_chat.$this->receiver_channel_id";

        if ($this->userId > $this->receiver_user_id) {
            $max = $this->userId;
            $this->userId = $this->receiver_user_id;
            $this->receiver_user_id = $max;
        }

        return "chat.$this->userId.$this->receiver_user_id";
    }
    public function __construct($messageObj, int $id, $avatar, string $username, int $userId)
    {
        $this->body = $messageObj["body"];
        $this->type_of_chat = $messageObj["type_of_chat"];

        $this->type_of_chat === "user" ? $this->receiver_user_id = $messageObj["receiver_user_id"]
            : $this->receiver_channel_id = $messageObj["receiver_channel_id"];
        $this->sender_id = $messageObj["sender_id"];
        $this->id = $id;
        $this->avatar = $avatar;
        $this->username = $username;
        $this->userId = $userId;
    }
    /**
     * Get the channels the event should broadcast on.
     *
     * @return array<int, Channel>
     */
    public function broadcastOn(): array
    {
        if ($this->receiver_channel_id) {
            $channels = array();

            $channelMembers = ChannelMembers::where("channel_id", $this->receiver_channel_id)->get();
            foreach ($channelMembers as $member)
                array_push($channels, new PrivateChannel("user.$member->user_id"));

            return $channels;
        } else {
            return [
                new PrivateChannel("user.$this->userId"),
                new PrivateChannel("user.$this->receiver_user_id")
            ];
        }
    }
}
