const { Domain, User } = require('../models');
const jwt = require('jsonwebtoken');

exports.createToken = async (req, res) => {
    const { clientSecret } = req.body;
    try {
        const domain = await Domain.findOne({
            where: { clientSecret },
            include: [{
                model: User,
                attribute: ['id', 'nick']
            }]
        })
        if(!domain) {
            return res.status(401).json({
                code:401,
                message: '등록되지 않은 도메인입니다. 먼저 도메인을 등록하세요.'
            })
        }
        const token = jwt.sign({
            id: domain.User.id,
            nick: domain.User.nick,
        },process.env.JWT_SECRET, { //option 공식문서 참고
            expiresIn: '1m',
            issuer: 'sns'
        })
        return res.json({
            code:200,
            message: '토근이 발급되었습니다.',
            token
        })
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            code: 500,
            message: 'server err'
        })
    }
}
exports.tokenTest = async (req, res) => {
    res.json(res.locals.decoded);
}