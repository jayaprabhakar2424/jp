

module.exports={
    default:{
        paths:["feature/**/*.feature"],
        require:["stefdef/**/*.js","support/**/*.js"],
        format:["progress","allure-cucumberjs/reporter"],
        TIMEOUT:8000,

    }
}