const youtube = require('../config/youtube');

const VID_RE = /^[a-zA-Z0-9_-]{11}$/;
const clean = (s = '') => String(s).trim();

const validateVideoId = (rawId) => {
  const id = clean(rawId);
  if (!VID_RE.test(id)) throw { status: 400, message: 'Invalid video ID' };
  return id;
};

const findVideo = async (id) => {
  const { data } = await youtube.videos.list({
    part: 'snippet,statistics',
    id,
  });
  return data.items && data.items[0] ? data.items[0] : null;
};

exports.getVideo = async (req, res) => {
  try {
    const id = validateVideoId(req.params.id);
    const video = await findVideo(id);
    if (!video) return res.status(404).json({ error: 'Video not found' });
    res.json(video);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || String(err) });
  }
};

exports.updateVideo = async (req, res) => {
  try {
    const id = validateVideoId(req.params.id);
    const { title = '', description = '' } = req.body;

    const existing = await findVideo(id);
    if (!existing) return res.status(404).json({ error: 'Video not found' });

    const updatedSnippet = {
      ...existing.snippet,
      title: title || existing.snippet.title,
      description: description || existing.snippet.description,
    };

    const { data } = await youtube.videos.update({
      part: 'snippet',
      requestBody: { id, snippet: updatedSnippet },
    });

    res.json(data);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || String(err) });
  }
};
