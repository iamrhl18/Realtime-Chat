let messages = [
  {
    id: 1,
    text: "welcome to real chat application",
    user: "raghav",
    timestamp: new Date().toISOString(),
  },
  {
    id: 2,
    text: "welcome to real chat application done by @iamrhl",
    user: "rahul",
    timestamp: new Date().toISOString(),
  }
];

const getMessages = (req, res) => {
  res.json({
    success: true,
    count: messages.length,
    data: messages,
  });
};

const createMessage = (req, res) => {
  const { text, user } = req.body;

  if (!text || !user) {
    return res.status(400).json({
      success: false,
      message: "Please provide text and user",
    });
  }

  const newMessage = {
    id: messages.length + 1,
    text,
    user,
    timestamp: new Date().toISOString(),
  };

  messages.push(newMessage);

  res.status(201).json({
    success: true,
    data: newMessage,
  });
};

const deleteMessage = (req, res) => {
  messages = [];
  res.json({
    success: true,
    message: "All messages deleted",
  });
};

const deleteAllMessages = (req, res) => {
    try {
        messages = [];
        res.json({
          success: true,
          message: "All messages deleted",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server Error",
            error: error.message
        }); 
    }
}

// adding new megsage 
const addMessage = (messageData) => {
    const newMessage = {
        id: messages.length + 1,
        text: messageData.text,
        user: messageData.user,
        timestamp: new Date().toISOString(),
    };
    messages.push(newMessage);
    return newMessage;  n
}
    

module.exports = {
  getMessages,
  createMessage,
  deleteMessage,
  deleteAllMessages,
  addMessage
};
