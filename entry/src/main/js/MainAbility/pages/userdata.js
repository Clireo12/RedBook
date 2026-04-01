const users = new Map();
export function addUser(username, password) {
    if (users.has(username)) {
        return false; // 用户名已存在
    }
    users.set(username, password);
    return true; // 注册成功
}

export function getUser(username) {
    return users.get(username);
}
