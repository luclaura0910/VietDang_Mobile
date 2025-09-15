const fs = require('fs');
const path = require('path');

const RubyVersion = '2.7.6';
const rubyFileName = '.ruby-version';
// const gemFileName = 'Gemfile';
const pathRubyFile = path.resolve(__dirname, `../${rubyFileName}`);
// const pathGemFile = path.resolve(__dirname, `../${gemFileName}`);

function updateVersionRuby() {
    return new Promise((resolve, reject) => {
        try {
            fs.writeFileSync(pathRubyFile, RubyVersion, 'utf8');
            console.log(`Success to update RubyVersion: ${RubyVersion}`);
            resolve();
        } catch (err) {
            console.log(
                `Error to update Android native config ${JSON.stringify(err)}`,
            );
            reject();
        }
    });
}

// function updateVersionGem() {
//     return new Promise((resolve, reject) => {
//         try {
//             const data = fs.readFileSync(pathGemFile, 'utf8');
//             const result = data.replace(/ruby '(.*)'/g, `ruby '${RubyVersion}'`);
//             fs.writeFileSync(pathGemFile, result, 'utf8');
//             console.log(`Success to update Gemfile: ${RubyVersion}`);
//             resolve();
//         } catch (err) {
//             console.log(`Error to update Android native config ${JSON.stringify(err)}`);
//             reject();
//         }
//     });
// }

async function start() {
    await updateVersionRuby();
}

start();
