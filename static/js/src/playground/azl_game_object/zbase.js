let ZL_GAME_OBJECTS = [];//用数组存所有物体


class ZlGameObject {
    constructor() {
        ZL_GAME_OBJECTS.push(this);

        this.has_called_start = false; //是否执行过start函数
        this.timedelta = 0; //当前帧距离上一帧的时间间隔，避免因浏览器不同导致物体移动速度不同
        this.uuid = this.create_uuid();

    }

    create_uuid() {
        let res = "";
        for (let i = 0; i < 8; i ++ ) {
            let x = parseInt(Math.floor(Math.random() * 10));  // 返回[0, 1)之间的数
            res += x;
        }
        return res;
    }

    start() { // 只会在第一帧执行一次
    }

    update() { // 每一帧均会执行一次
    }

    late_update() { //在每一帧最后执行一次
    }

    on_destroy() {//在被销毁前执行一次
    }

    destroy() { // 删掉该物体
        this.on_destroy();


        for (let i = 0; i < ZL_GAME_OBJECTS.length; i++) {
            if(ZL_GAME_OBJECTS[i] === this) {
                ZL_GAME_OBJECTS.splice(i,1);
                break;
            }
        }
    }
}

let last_timestamp;
let ZL_GAME_ANIMATION = function(timestamp) {//每一帧的操作函数
    for (let i = 0;i<ZL_GAME_OBJECTS.length; i++){
        let obj = ZL_GAME_OBJECTS[i];
        if(!obj.has_called_start) {
            obj.start();
            obj.has_called_start = true;
        } else {
            obj.timedelta = timestamp - last_timestamp;
            obj.update();
        }
    }

    for (let i = 0; i < ZL_GAME_OBJECTS.length; i++ ) {
        let obj = ZL_GAME_OBJECTS[i];
        obj.late_update();
    }

    last_timestamp = timestamp;

    requestAnimationFrame(ZL_GAME_ANIMATION);
}

requestAnimationFrame(ZL_GAME_ANIMATION);//将一秒钟分为60帧的函数
