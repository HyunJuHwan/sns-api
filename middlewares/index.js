const jwt = require('jsonwebtoken');

exports.isLoggedIn = (req, res, next) => {
    if(req.isAuthenticated()) { //passport 를 사용해서 로그인 했는지 검증
        next();
    } else {
        req.status(403).send('로그인 필요');
    }
};

exports.isNotLoggedIn = (req, res, next) => {
    if(!req.isAuthenticated()) { //passport 를 사용해서 로그인 했는지 검증
        next();
    } else {
        const message = encodingURIComponent('이미 로그인 한 상태입니다.');
        res.redirect(`/?error=${message}`);
    }
};

exports.verifyToken = (req, res, next) => {
    try {
        res.locals.decoded = jwt.verify(req.headers.authorization, process.env.JWT_SECRET);
        return next();
    } catch (error) {
        console.log(error.name);
        if(error.name === 'TokenExpiredError'){
            return res.status(419).json({
                code: 419,
                message: '토근이 만료되었습니다.'
            })
        }
        return res.status(401).json({
            code: 401,
            message: '유효하지않은 토큰 입니다.'
        })
    }
};