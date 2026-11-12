<?php

namespace App\Events;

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
    public $sender_id;
    public $avatar;
    public $username;
    // public $updated_at;
    // public $created_at;
    public int $id;

    public function __construct($messageObj, int $id, string $avatar, string $username)
    {
        $this->body = $messageObj["body"];
        $this->type_of_chat = $messageObj["type_of_chat"];
        $this->receiver_channel_id = $messageObj["receiver_channel_id"];
        $this->sender_id = $messageObj["sender_id"];
        // $this->updated_at = $messageObj["updated_at"];
        // $this->created_at = $messageObj["created_at"];
        $this->id = $id;
        $this->avatar = $avatar;
        $this->avatar = $avatar;
        $this->username = $username;
    }
    /**
     * Get the channels the event should broadcast on.
     *
     * @return array<int, Channel>
     */
    public function broadcastOn(): array
    {
        return [
            new PrivateChannel("channel.$this->receiver_channel_id"),
        ];
    }
}
