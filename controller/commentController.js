const youtube = require('../config/youtube');

const clean = (s = '') => String(s).trim();

exports.addComment = async (req, res) => {
  try {
    const id = clean(req.params.id);
    const text = clean(req.body.text);
    if (!text) return res.status(400).json({ error: 'Comment text required' });

    const { data } = await youtube.commentThreads.insert({
      part: 'snippet',
      requestBody: {
        snippet: {
          videoId: id,
          topLevelComment: { snippet: { textOriginal: text } },
        },
      },
    });

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message || String(err) });
  }
};

exports.replyComment = async (req, res) => {
  try {
    const parentId = clean(req.params.commentId);
    const text = clean(req.body.text);
    if (!text) return res.status(400).json({ error: 'Reply text required' });

    const { data } = await youtube.comments.insert({
      part: 'snippet',
      requestBody: { snippet: { parentId, textOriginal: text } },
    });

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message || String(err) });
  }
};

exports.deleteComment = async (req, res) => {
  try {
    const commentId = clean(req.params.commentId);
    await youtube.comments.delete({ id: commentId });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message || String(err) });
  }
};
