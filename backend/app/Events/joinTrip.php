<?php

namespace App\Events;

use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PresenceChannel;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class joinTrip implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels; // i should understand

    /**
     * Create a new event instance.
     */
    public $body;
    public $type_of_chat;
    public $receiver_channel_id;
    public $sender_id;
    // public $updated_at;
    // public $created_at;
    public $id;

    public function __construct($messageObj, $id)
    {        
        $this->body = $messageObj["body"];
        $this->type_of_chat = $messageObj["type_of_chat"];
        $this->receiver_channel_id = $messageObj["receiver_channel_id"];
        $this->sender_id = $messageObj["sender_id"];
        // $this->updated_at = $messageObj["updated_at"];
        // $this->created_at = $messageObj["created_at"];
        $this->id = $id;
    }

    /**
     * Get the channels the event should broadcast on.
     *
     * @return array<int, Channel>
     */
    public function broadcastOn(): array
    {
        return [
            new Channel('id'),
            
        ];
        // new PrivateChannel('channel-name'),
    }
}
