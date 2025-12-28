# ProjectDIVAFSeacher
This is my work on reverse engineering the means of grabbing edit data and its associated metadata for the Hatsune Miku Project DIVA F and F 2nd games on the PlayStation 3.

![miku miku oo ee oo](Assets/feeling.jpeg)

# Technical write-up
## Project DIVA F
### "Your Data"
???
### "Data Search"
???
### "Online Data List"
Retrieving the online data list will typically get you something that looks like this.
![](Research/F/reference/Screenshot%202025-08-10%2022-16-16.png)
What's going on behind the scenes is as follows:
```POST /ranking_view/func/get_ranking HTTP/1.1
Host: ranking-view-g01.u0.np.community.playstation.net
Connection: Keep-Alive
Content-Length: 206
Accept-Encoding: identity
User-Agent: PS3Community-agent/1.0.0 libhttp/1.0.0

<?xml version="1.0" encoding="utf-8"?><ranking platform="ps3" sv="4.92"><titleid>NPWR04679_00</titleid><board>120</board><start>1</start><list-max>10</list-max><option message="true" info="true"/></ranking>
HTTP/1.1 200 OK
Content-Type: text/xml;charset=UTF-8
Content-Length: 4551
Server: Apache
Sce-Np-Signature: NPSIGNATUREHERE
Date: Sat, 09 Aug 2025 23:46:28 GMT
Connection: keep-alive

<?xml version="1.0" encoding="utf-8"?><ranking result="00"><update>2025-08-09T23:31:07Z</update><total>21552</total><list number="10"><record serial="1"><jid>douglas-subsero@b6.br.np.playstation.net</jid><rank>1</rank><max-rank>1</max-rank><score>30572</score><name>douglas-subsero</name><message>pcid(0) deleted.</message><info>AAAAAAAAAAAAAAAAAAAAAGx3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALQAtAC0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoAEQAZQBsAGUAdABlAGQAKQAAAAAAAAAAAAAAAAAAAAAAAAAAAA==</info><data>0</data><date>2025-08-09T18:31:30Z</date></record><record serial="2"><jid>Flocon_De__Neige@c4.fr.np.playstation.net</jid><rank>2</rank><max-rank>1</max-rank><score>30571</score><name>Flocon_De__Neige</name><message>pcid(0) DataType(1)</message><info>AAAAAAAAAAABAAAAAAAAAGt3AAAAAAAAcGFsbWVpcm94AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAATgBPACAATgBBAE0ARQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABFAGQAaQB0ACAARABhAHQAYQAAAAAAAAAAAAAAAAAAAAAAAAAAAA==</info><data>0</data><date>2025-08-09T11:02:43Z</date></record><record serial="3"><jid>VxF_MoNsTeR@b1.jp.np.playstation.net</jid><rank>3</rank><max-rank>1</max-rank><score>30570</score><name>VxF_MoNsTeR</name><message>pcid(0) DataType(1)</message><info>AAAAAAAAAAABAAAAAAAAAGp3AAAAAAAAcGFsbWVpcm94AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAATgBPACAATgBBAE0ARQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABFAGQAaQB0ACAARABhAHQAYQAAAAAAAAAAAAAAAAAAAAAAAAAAAA==</info><data>0</data><date>2025-08-09T10:49:26Z</date></record><record serial="4"><jid>palmeirox@a4.pt.np.playstation.net</jid><rank>4</rank><max-rank>1</max-rank><score>30569</score><name>palmeirox</name><message>pcid(0) DataType(1)</message><info>AAAAAAAAAAABAAAAAAAAAGl3AAAAAAAAcGFsbWVpcm94AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAATgBPACAATgBBAE0ARQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABFAGQAaQB0ACAARABhAHQAYQAAAAAAAAAAAAAAAAAAAAAAAAAAAA==</info><data>0</data><date>2025-08-09T08:58:40Z</date></record><record serial="5"><jid>k_e_n_y_s@b3.br.np.playstation.net</jid><rank>5</rank><max-rank>1</max-rank><score>30568</score><name>k_e_n_y_s</name><message>pcid(0) DataType(1)</message><info>AAAAAAAAAAABAAAAAAAAAGh3AAAAAAAAYmVhdGxlbW5reWh1bWFuAAAAAAAAAAAAAAAAAAAAAAAAAAAAVgBvAGMAYQBsAG8AaQBkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABCAGEAZAAgAEEAcABwAGwAZQAAAAAAAAAAAAAAAAAAAAAAAAAAAA==</info><data>0</data><date>2025-08-09T03:58:26Z</date></record><record serial="6"><jid>ioryyagami01@c9.mx.np.playstation.net</jid><rank>6</rank><max-rank>1</max-rank><score>30567</score><name>ioryyagami01</name><message>pcid(0) DataType(1)</message><info>AAAAAAAAAAABAAAAAAAAAGd3AAAAAAAAeXVnb19vZ2FtaQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAATgBPACAATgBBAE0ARQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABUAHIAaQBwAGwAZQAgAGIAYQBrAGEAAAAAAAAAAAAAAAAAAAAAAA==</info><data>0</data><date>2025-08-07T16:21:43Z</date></record><record serial="7"><jid pc="1">nan01012015@b3.br.np.playstation.net</jid><rank>7</rank><max-rank>1</max-rank><score>30566</score><name>nan01012015</name><message>pcid(1) DataType(1)</message><info>AAAAAAAAAAABAAAAAAAAAGZ3AAAAAAAAYmVhdGxlbW5reWh1bWFuAAAAAAAAAAAAAAAAAAAAAAAAAAAAVgBvAGMAYQBsAG8AaQBkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABCAGEAZAAgAEEAcABwAGwAZQAAAAAAAAAAAAAAAAAAAAAAAAAAAA==</info><data>0</data><date>2025-08-06T00:51:57Z</date></record><record serial="8"><jid>SaiyanSonic-FR@c7.cl.np.playstation.net</jid><rank>8</rank><max-rank>1</max-rank><score>30565</score><name>SaiyanSonic-FR</name><message>pcid(0) DataType(1)</message><info>AAAAAAAAAAABAAAAAAAAAGV3AAAAAAAAU2FpeWFuU29uaWMtRlIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABLAGkAbQBpACAATgBpACAAIAAoAGUAbQBwAHQAeQApAAAAAAAAAA==</info><data>0</data><date>2025-08-06T00:50:33Z</date></record><record serial="9"><jid>TH3_GH05T_W1K1@b4.mx.np.playstation.net</jid><rank>9</rank><max-rank>1</max-rank><score>30564</score><name>TH3_GH05T_W1K1</name><message>pcid(0) DataType(1)</message><info>AAAAAAAAAAABAAAAAAAAAGR3AAAAAAAAeXVnb19vZ2FtaQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAATgBPACAATgBBAE0ARQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABUAHIAaQBwAGwAZQAgAGIAYQBrAGEAAAAAAAAAAAAAAAAAAAAAAA==</info><data>0</data><date>2025-08-06T00:05:07Z</date></record><record serial="10"><jid>nan01012015@b3.br.np.playstation.net</jid><rank>10</rank><max-rank>1</max-rank><score>30563</score><name>nan01012015</name><message>pcid(0) DataType(1)</message><info>AAAAAAAAAAABAAAAAAAAAGN3AAAAAAAAYmVhdGxlbW5reWh1bWFuAAAAAAAAAAAAAAAAAAAAAAAAAAAAVgBvAGMAYQBsAG8AaQBkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABCAGEAZAAgAEEAcABwAGwAZQAAAAAAAAAAAAAAAAAAAAAAAAAAAA==</info><data>0</data><date>2025-08-05T23:50:54Z</date></record></list></ranking>
```
To get back data list, a POST request is made to `http://ranking-view-g01.u0.np.community.playstation.net/ranking_view/func/get_ranking` in an XML format that seems multi-purpose by the presence of `platform` and `titleid` attributes, and may be more attributed to the way PSN works as opposed to the game itself. You can ask the server for a maximum of 256 items at once, but this is usually limited to 10 entries in-game.

#### Online Data XML Format
| Tag      | Description                                                                                                                                                                    | Example                                     |
|----------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------|
| jid      | PlayStation Network username in an email address format. Full purpose unknown.                                                                                                 | username@c1.us.np.playstation.net           |
| rank     | ???                                                                                                                                                                            | 1                                           |
| max-rank | ???                                                                                                                                                                            | 1                                           |
| score    | Edit ID number.                                                                                                                                                                | 30574                                       |
| name     | PlayStation Network username.                                                                                                                                                  | username                                    |
| message  | Some form of metadata relating to the kind of data stored for a given edit. The `pcid` number is typically 0, but values of 1 and 2 have also been seen. Full purpose unknown. | `pcid(0) DataType(1)` or `pcid(0) deleted.` |
| info     | Metadata containing binary data encoded into base64. Has been seen to contain the uploader's PlayStation Network username and the edit name.                                   | See: Research/F/captures/base64info.txt     |
| data     | Purpose unknown.                                                                                                                                                               | 0                                           |
| date     | Upload date in ISO 8601 format.                                                                                                                                                | 2025-08-13T03:20:13Z                        |

### Downloading the data
This has not yet been replicated, as I haven't been able to do anything about the TLS 1.2 encryption used that takes care of actually downloading the edit data.
## Project DIVA F 2nd
Appears similar to F's functionality, but needs more investigation.
## PlayStation Network/Etc
### Game IDs
Taken from the US PlayStation Store versions.
- NPWR04679 = Hatsune Miku Project DIVA F
- NPWR07058 = Hatsune Miku Project DIVA F 2nd

### System software version
Some of the queries made by Project DIVA F include your system software version. To fake an appropriate response, we can query `http://fus01.ps3.update.playstation.net/update/ps3/list/us/ps3-updatelist.txt` to determine the latest system software version. An example output looks something like this:
```# US
Dest=84;CompatibleSystemSoftwareVersion=4.9200-;
Dest=84;IncrementalUpdateVersion=00010b28-00010b28;ImageVersion=00010b72;SystemSoftwareVersion=4.9200;CDN=http://dus01.ps3.update.playstation.net/update/ps3/image/us/2025_0305_c179ad173bbc08b55431d30947725a4b/PS3PATCH.PUP;CDN_Timeout=30;
Dest=84;ImageVersion=00010b72;SystemSoftwareVersion=4.9200;CDN=http://dus01.ps3.update.playstation.net/update/ps3/image/us/2025_0305_c179ad173bbc08b55431d30947725a4b/PS3UPDAT.PUP;CDN_Timeout=30;
```
### Sce-Np-Signature header
Seen in server responses as a form of authentication. Not yet implemented.

### Packet capture methodology
`tcpdump -i any host 192.168.1.215 -w /tmp/test.pcap`