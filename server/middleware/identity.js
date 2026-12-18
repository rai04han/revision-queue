function attachDevUser(req, res, next) {
    const devUserId = process.env.DEV_USER_ID?.trim();

    if(!devUserId) {
        return res.status(500).json({ error: "server identity is not configured"});
    }

    req.user = { id: devUserId };
    next();
}

module.exports = { attachDevUser };