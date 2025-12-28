const axios = require('axios');
const fs = require('fs');
const xmlFormat = require('xml-formatter');
const { XMLParser } = require('fast-xml-parser');
const express = require('express');
const path = require('path');
const merge = require('deepmerge');
const app = express();
require('dotenv').config()
const port = process.env.PORT || 80;
const debug = process.env.DEBUG || false;

const config = {
    headers: {
        'User-Agent': 'PS3Community-agent/1.0.0 libhttp/1.0.0'
    }
}

if (!fs.existsSync(path.join(__dirname, 'xml'))) {
    fs.mkdirSync(path.join(__dirname, 'xml'));
}

async function getLatestSystemSoftwareVer() {
    let promise = new Promise((resolve, reject) => axios.get('http://fus01.ps3.update.playstation.net/update/ps3/list/us/ps3-updatelist.txt', config)
        .then(response => {
            resolve(response.data.split("=")[2].split("-")[0].substring(0, 4));
        }));
    let ver = await promise;
    // Make sure my JS shittery didn't just return garbage
    if (/^[1-9]\.[0-9]{2}/g.test(ver)) {
        if (debug) console.log(`According to 'fus01.ps3.update.playstation.net', the latest system software is ${ver}`);
        return ver;
    } else {
        fallBackVer = "4.92";
        console.error(`! Couldn't determine latest system software, falling back to ${fallbackVer}`);
        return fallBackVer;
    };
}

function getEm(start, listMax) {
    // You can only list a maximum number of 256 rankings at once
    const xmlFunny = `<?xml version="1.0" encoding="utf-8"?><ranking platform="ps3" sv="${getLatestSystemSoftwareVer()}"><titleid>NPWR04679_00</titleid><board>120</board><start>${start || 1}</start><list-max>${listMax || 256}</list-max><option message="true" info="true"/></ranking>`;
    axios.post('http://ranking-view-g01.u0.np.community.playstation.net/ranking_view/func/get_ranking', xmlFunny, config)
        .then(response => {
            let formatted = xmlFormat(response.data, {
                indentation: '\t',
                collapseContent: true,
                lineSeparator: '\n'
            });
            //console.log('Response:', formatted);
            let fileName = path.join(__dirname, 'xml', `get_ranking${start || 1}.xml`)
            fs.writeFile(fileName, formatted, (err) => {
                if (err) {
                    console.error('! Error writing file:', err);
                    return;
                }
                console.log(`Wrote '${fileName}'`);
            });
        })
        .catch(err => {
            console.error('! Error:', err);
        });
}

// This code is horrible.
function getAndCobbleEmAll() {
    console.log('Grabbing everything')
    // Do this so we can save the initial total
    getEm();

    // Parse the XML so we can retrieve the total
    const xmlFile = fs.readFileSync(path.join(__dirname, 'xml', 'get_ranking1.xml'), 'utf8');
    const parser = new XMLParser();
    const json = parser.parse(xmlFile);
    let total = json.ranking.total;

    console.log(`Total edits: ${total}`);
    // Is the total evenly divisible by 256?
    if ((total / 10) % 1 != 0) {
        // TODO: Do more thinking about this math...
        var pages = Math.round((total / 256) + 2);
    } else {
        var pages = (total / 256);
    }

    console.log(`Attempting to return ${pages} XML pages`);

    // Start at 2, because we already started at 1 by trying to get the initial total value
    for (var i = 2; i < pages; i++) {
        //console.log(((i - 1) * 256) + 1)
        getEm(((i - 1) * 256) + 1);
    }

    // Cobble everything together
    // TODO: Figure out how to not have nested arrays
    let xmls = fs.readdirSync(path.join(__dirname, 'xml'));
    let jason = [];
    xmls.forEach((file) => {
        console.log(`Cobbling '${path.join(__dirname, 'xml', file)}'`);

        const xmlFile = fs.readFileSync((path.join(__dirname, 'xml', file)), 'utf8');
        const parser = new XMLParser();
        const json = parser.parse(xmlFile);
        console.log(json)
        jason.push(json.ranking.list?.record);
    });

    let fileName = path.join(__dirname, 'cobbled.json');
    fs.writeFile(fileName, JSON.stringify(jason), (err) => {
        if (err) {
            console.error('! Error writing file:', err);
            return;
        }
        console.log(`Wrote '${fileName}'`);
    });
}

getAndCobbleEmAll();

app.get('/', (req, res) => {
    res.send('It works!');
});

app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});

// Future search function: if (query.search) stuff = stuff.filter(o => o.type === query.search);

/* Other stuff of interest I messed with from DIVA F

axios.get('http://static-resource.np.community.playstation.net/np/resource/title/NPWR04679_00/storage/NPWR04679_00-storage.xml', config)
    .then(response => {
        console.log(response.headers);
        console.log(response.data);
        //console.log(response.status);
        //console.log(response.statusText);
        //console.log(response.config);
    });

axios.get('http://static-resource.np.community.playstation.net/np/resource/title/NPWR04679_00/ranking/NPWR04679_00-ranking.xml', config)
    .then(response => {
        console.log(response.headers);
        console.log(response.data);
        //console.log(response.status);
        //console.log(response.statusText);
        //console.log(response.config);
    });

// Requires PSN auth in 'Authorization' header (this is F)
const xmlFunny2 = `<?xml version="1.0" encoding="utf-8"?><searchjid platform="ps3" sv="4.92"><online-id>gabs00__</online-id></searchjid>`;

// F 2nd
// <?xml version="1.0" encoding="utf-8"?><profile platform="ps3" sv="4.92"><jid>sackboydjso@c2.cl.np.playstation.net</jid><avatar size="l"/></profile>

axios.post('http://searchjid.usa.np.community.playstation.net/basic_view/func/search_jid', xmlFunny2, config)
    .then(response => {
        let formatted = xmlFormat(response.data, {
            indentation: '\t',
            collapseContent: true,
            lineSeparator: '\n'
        });
        console.log('Response:', formatted);
        fs.writeFile('search_jid.xml', formatted, (err) => {
            if (err) {
                console.error('Error writing file:', err);
                return;
            }
            console.log('File saved!');
        });
    })
    .catch(error => {
        console.error('Error:', error);
    }); */