import Message from '../models/Message.js';

export const sendMessage = async (req, res) => {
  try {
    const { recipientId, content, projectId, proposalId } = req.body;

    const message = new Message({
      sender: req.user.id,
      recipient: recipientId,
      project: projectId,
      proposal: proposalId,
      content
    });

    await message.save();
    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getMessages = async (req, res) => {
  try {
    const userId = req.user.id;
    const { projectId, proposalId } = req.query;

    let query = {
        $or: [{ sender: userId }, { recipient: userId }]
    };

    if (projectId) query.project = projectId;
    if (proposalId) query.proposal = proposalId;

    const messages = await Message.find(query).sort({ createdAt: 1 })
        .populate('sender', 'firstName lastName')
        .populate('recipient', 'firstName lastName');

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
