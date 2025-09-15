const log = (msg, color, ...params) => {
    if (__DEV__) {
        if (typeof msg === 'object') {
            msg = JSON.stringify(msg);
        }
        if (Array.isArray(params) && params.length > 0) {
            params = params.map((item) => JSON.stringify(item));
        }
        switch (color) {
            case 'success':
                console.log(
                    '\x1b[42m%s\x1b[0m\x1b[32m%s',
                    'SUCCESS\n',
                    msg,
                    ...params,
                    '\x1b[0m',
                );
                break;
            case 'error':
                console.log(
                    '\x1b[41m%s\x1b[0m\x1b[31m%s',
                    'ERROR\n',
                    msg,
                    ...params,
                    '\x1b[0m',
                );
                break;
            case 'start':
                console.log(
                    '\x1b[45m%s\x1b[0m\x1b[35m%s',
                    'START\n',
                    msg,
                    ...params,
                    '\x1b[0m',
                );
                break;
            case 'warning':
                console.log(
                    '\x1b[43m%s\x1b[0m\x1b[33m%s',
                    'WARN\n',
                    msg,
                    ...params,
                    '\x1b[0m',
                );
                break;
            case 'render':
                console.log(
                    '\x1b[44m%s\x1b[0m\x1b[34m%s',
                    'RENDER\n',
                    msg,
                    ...params,
                    '\x1b[0m',
                );
                break;
            case 'info':
                console.log(
                    '\x1b[46m%s\x1b[0m\x1b[36m%s',
                    'INFO\n',
                    msg,
                    ...params,
                    '\x1b[0m',
                );
                break;

            default:
                console.log(msg, ...params);
                break;
        }
    }
};

export {log}