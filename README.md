# 战网登录快捷入口

这个油猴脚本在网易 OAuth 登录页（`oauth.g.mkey.163.com`）的原「登录」按钮下方添加「战网登录」。点击后会在新标签页打开[战网官方登录页](https://account.battlenet.com.cn/login/zh/?app=apph&showCredentials=true)。脚本只提供跳转入口，不读取或提交账号和密码。

## 安装与使用

1. 安装并启用 [Tampermonkey（油猴）](https://www.tampermonkey.net/)。
2. 打开 [battlenet-direct-login.user.js](battlenet-direct-login.user.js)，点击 **Raw**。如果出现油猴安装界面，点击「安装」。如果只显示源代码，在油猴管理面板新建脚本，粘贴完整代码并保存。
3. 打开或刷新网易登录页，点击原「登录」按钮下方的「战网登录」。

如果按钮没有出现，请确认地址栏的域名是 `oauth.g.mkey.163.com`，并检查脚本是否启用。
