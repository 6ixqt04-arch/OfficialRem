const CFG={invite:"https://discord.com/oauth2/authorize?client_id=1479316059910574171",support:"https://discord.gg/xJEDj2vWPK",avatar:"https://file.garden/at4pRZh_cpzoYuI0/7884bac2a564ea4dd178292d6d5a30c4.jpg",prefix:"&",docs:"",banner:"https://file.garden/at4pRZh_cpzoYuI0/15e102611927a1e2e7778c5fb42d46e7.gif"};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$$("[data-invite]").forEach(e=>e.href=CFG.invite);$$("[data-support]").forEach(e=>e.href=CFG.support);
$$("[data-av]").forEach(e=>{e.style.backgroundImage="url("+CFG.avatar+")";e.style.backgroundSize="cover";e.style.backgroundPosition="center"});
$$("[data-ban]").forEach(e=>e.style.backgroundImage="url("+CFG.banner+")");
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
function tilt(el){el.addEventListener("pointermove",e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;el.style.setProperty("--mx",(x*100).toFixed(1)+"%");el.style.setProperty("--my",(y*100).toFixed(1)+"%");el.classList.add("hot","live");if(e.pointerType==="mouse"&&!rm){el.style.setProperty("--rx",((.5-y)*5).toFixed(2)+"deg");el.style.setProperty("--ry",((x-.5)*6).toFixed(2)+"deg")}});el.addEventListener("pointerleave",()=>{el.classList.remove("hot","live");el.style.setProperty("--rx","0deg");el.style.setProperty("--ry","0deg")})}
$$(".pf").forEach(tilt);
$$(".pf-stats b[data-n],.facts b[data-n]").forEach(b=>{const n=+b.dataset.n;if(rm)return;b.textContent="0";new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();const t0=performance.now(),f=t=>{const p=Math.min((t-t0)/1100,1);b.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}).observe(b)});

document.addEventListener("pointerdown",e=>{const b=e.target.closest(".ib");if(!b)return;const r=b.getBoundingClientRect(),i=document.createElement("span");i.className="rp";i.style.left=e.clientX-r.left+"px";i.style.top=e.clientY-r.top+"px";b.appendChild(i);setTimeout(()=>i.remove(),750)});
$("#cpi").onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(CFG.invite);b.textContent="Link copied"}catch(z){b.textContent="Copy failed, use Invite Rem"}setTimeout(()=>b.textContent="Copy invite link",1800)};

/* commands */
const D=`Moderation|lock|Lock a channel||1
Moderation|snipe|Shows recently deleted messages||1
Moderation|editsnipe|Shows recently edited messages||1
Moderation|purge|Purge messages in this channel|p,clear|1
Moderation|purge embeds|Purge messages with embeds||1
Moderation|purge links|Purge messages containing links||1
Moderation|purge me|Purge your own messages||1
Moderation|purge user|Purge a user's messages|member|1
Moderation|purgebots|Purge bot messages|pb,purgebot|1
Moderation|purgeuser|Purge messages from a user (alias of purge user)|pu|0
Moderation|topcheck|Top.gg vote check for the server||0
Moderation|topcheck enable|Turn the vote check on||0
Moderation|topcheck disable|Turn the vote check off||0
Moderation|prefix|Shows or changes the bot prefix for this server|setprefix,prefixset|1
Moderation|nick|Change a member's nickname|setnick,nickname,changenick|1
Moderation|lockall|Lock every channel in the server||1
Moderation|unlockall|Unlock every channel in the server||1
Moderation|hideall|Hide every channel from @everyone||1
Moderation|unhideall|Reveal every hidden channel||1
Moderation|slowmode|Set slowmode for a channel||1
Moderation|unslowmode|Remove slowmode from a channel||1
Moderation|clone|Clone a channel with its permissions||1
Moderation|audit|View recent audit log entries|auditlog,logs|1
Moderation|warn|Warns a user||1
Moderation|clearwarns|Clear warns for a user|clearwarn|1
Moderation|role|Give or remove a role from a member|r|0
Moderation|role humans|Give or remove a role for every human||0
Moderation|role bots|Give or remove a role for every bot||0
Moderation|role all|Give or remove a role for everyone|everyone|0
Moderation|role unverified|Give or remove a role for unverified members||0
Moderation|role create|Create a new role||0
Moderation|role delete|Delete a role||0
Moderation|hide|Hide a channel||1
Moderation|kick|Kicks a member from the server.|kickmember|1
Moderation|mute|Timeout a member|timeout|1
Moderation|unhide|Unhide a channel||1
Moderation|ban|Bans a user from the Server|fuckban,hackban|1
Moderation|unbanall|Unbans all users from the server|massunban,unban-all|1
Moderation|unmute|Remove timeout from a member|untimeout|1
Moderation|unlock|Unlock a channel||1
Moderation|unban|Unbans a user from the Server|forgive,pardon|1
Server|ignore|Manage ignored commands, channels, users, and bypassed users.||0
Server|ignore command|Manage ignored commands in this server.||0
Server|ignore command add|Adds a command to the ignore list.||0
Server|ignore command remove|Removes a command from the ignore list.||0
Server|ignore command show|Displays the list of ignored commands.||0
Server|ignore channel|Manage ignored channels in this server.||0
Server|ignore channel add|Adds a channel to the ignore list.||0
Server|ignore channel remove|Removes a channel from the ignore list.||0
Server|ignore channel show|Displays the list of ignored channels.||0
Server|ignore user|Manage ignored users in this server.||0
Server|ignore user add|Adds a user to the ignore list.||0
Server|ignore user remove|Removes a user from the ignore list.||0
Server|ignore user show|Displays the list of ignored users.||0
Server|ignore bypass|Manage bypassed users in this server.||0
Server|ignore bypass add|Adds a user to the bypass list.||0
Server|ignore bypass remove|Removes a user from the bypass list.||0
Server|ignore bypass show|Displays the list of bypassed users.|list|0
Utility|afk|Set yourself as AFK|a|1
Utility|serverinfo|Show detailed server information|sinfo,si|1
Utility|roleinfo|Show details about a role|ri|1
Utility|banner|Show a user's banner|userbanner,ub|1
Utility|avatar|Show a user's avatar|av|1
Utility|serverbanner|Show the server banner|sb,guildbanner|1
Utility|uptime|How long Rem has been online||1
Utility|ping|Check bot latency||1
Utility|sharding|View shard status and latency|shards,shard|1
Utility|github|Rem's GitHub link||1
Utility|report|Report a bug to the Development team.|bug|1
Server|vanityroles|Give a role to members who advertise your vanity URL||0
Server|vanityroles setup|Setup a vanity role configuration with advanced validation||0
Server|vanityroles show|Display all vanity role configurations with detailed status||0
Server|vanityroles reset|Reset all vanity role configurations with confirmation||0
Server|vanityroles stats|Display detailed system statistics||0
Server|vanityroles test|Test a vanity URL status manually||0
Server|vanityroles toggle|Enable or disable a specific vanity role configuration||0
Automod|filter|Manage word filters||1
Automod|filter enable|Enable a filter.||1
Automod|filter disable|Disable the current filter.||1
Backups|backup|Manage server backups with various subcommands||1
Backups|backup create|Create a new server backup||1
Backups|backup list|List all your server backups||1
Backups|backup delete|Delete a server backup by ID||1
Backups|backup info|View details of a server backup by ID||1
Backups|backup transfer|Transfer a server backup to another user||1
Backups|backup preview|Preview the contents of a server backup||1
Backups|backup export|Export a server backup as a JSON file||1
Backups|backup import|Import a server backup from a JSON file||1
Backups|backup verify|Verify the integrity of a server backup||1
Backups|backup stats|View statistics about server backups||1
Backups|backup load|Restore a server backup by ID||1
Antinuke|extraowner|Manage Extra Owners|extraown,owner|1
Antinuke|extraowner add|Add an Extra Owner||1
Antinuke|extraowner remove|Remove an Extra Owner||1
Antinuke|extraowner list|List Extra Owners|view,show|1
Utility|stats|Shows Rem statistics|botinfo,botstats,bi,statistics|1
Leveling|level|Leveling system||1
Leveling|level rank|View your current rank and level||1
Leveling|level settings|Configure leveling settings|config|1
Leveling|level setxp|Set XP amount per message||1
Leveling|level setmessage|Set level-up message||1
Leveling|level setcolor|Set embed color||1
Leveling|level thumbnail|Toggle user thumbnail in level-up messages||1
Leveling|level cooldown|Set message cooldown in seconds||1
Leveling|level rewards|Manage level rewards||1
Leveling|level rewards add|Add a level reward||1
Leveling|level rewards remove|Remove a level reward||1
Leveling|level rewards list|List all level rewards||1
Leveling|level multiplier|Manage XP multipliers||1
Leveling|level multiplier add|Add an XP multiplier||1
Leveling|level multiplier remove|Remove an XP multiplier||1
Leveling|level multiplier list|List all XP multipliers||1
Leveling|level blacklist|Manage leveling blacklists||1
Leveling|level blacklist add|Add to the leveling blacklist||1
Leveling|level blacklist remove|Remove from the leveling blacklist||1
Leveling|level blacklist list|List the leveling blacklist||1
Leveling|setlevelrole|Set a role for a specific level (admin only)||1
Leveling|removelevelrole|Remove a level role (admin only)||1
Leveling|listlevelroles|List all level roles (admin only)||1
Leveling|resetxp|Reset a user's XP (admin only)||1
Leveling|setxp|Set a user's XP (admin only)||1
Leveling|setlevel|Set a user's level (admin only)||1
Leveling|level placeholders|Show available placeholders for level-up messages||1
Leveling|level enable|Enable the leveling system||1
Leveling|level disable|Disable the leveling system||1
Leveling|level stats|View detailed level statistics||1
Leveling|level channel|Set the level-up announcement channel||1
Fun|compliment|Send someone a compliment||0
Fun|image|Search for an image and display a random one.|img|0
Fun|howgay|check someone gay percentage|gay|0
Fun|lesbian|check someone lesbian percentage|lesbo|0
Fun|horny|check someone horniness percentage|horniness|0
Fun|cute|check someone cuteness percentage|cuteness|0
Fun|intelligence|check someone intelligence percentage|iq|0
Fun|gif|Search for a gif and display a random one.||0
Fun|iplookup|Get accurate IP info|ip|0
Fun|weather|Get the weather for a city||0
Fun|fakeban|Prank someone with a fake ban|fban|0
Fun|spank|Spank someone||0
Fun|kill|Dramatically take someone out||0
Fun|8ball|Ask the magic 8ball|8b|0
Fun|truth|Get a truth question|t|0
Fun|dare|Get a dare|d|0
Fun|translate|Translate text to another language|tl|0
Community|ticket|Ticket system commands||1
Community|ticket setup|Setup the ticket system with interactive dropdowns||1
Community|ticket reset|Reset the entire ticket system||1
Community|ticket close|Close the current ticket||1
Community|ticket transcript|Get ticket transcript||1
Community|ticket add|Add user(s) or role(s) to ticket||1
Community|ticket remove|Remove user from ticket||1
Community|ticket rename|Rename the ticket channel||1
Community|ticket claim|Claim the current ticket||1
Community|ticket category-add|Add a ticket category||1
Community|ticket category-remove|Remove a ticket category||1
Community|ticket category-list|List all ticket categories||1
Community|ticket category-default|Add default ticket categories||1
Community|ticket panel-send|Send the ticket panel||1
Utility|pfp|Profile picture commands|pfps|0
Utility|pfp anime|Random anime profile pictures||0
Utility|pfp male|Random male profile pictures||0
Utility|pfp female|Random female profile pictures||0
Utility|pfp matching|Matching profile picture pairs||0
Server|setserverprofile|Manage Rem's server-specific profile settings.|serverprofile|0
Server|setserverprofile name|Set Rem's nickname in this server.|nick,nickname|0
Server|setserverprofile bio|Set Rem's bio for this server only.|about|0
Server|setserverprofile avatar|Set Rem's avatar for this server only (attach an image).|botpfp,botavatar|0
Server|setserverprofile banner|Set Rem's banner for this server only (attach an image).||0
Server|setserverprofile reset|Reset Rem's server profile (nickname, avatar, banner, bio).|clear|0
Utility|userinfo|Show detailed information about a user|user,ui,whois,who|1
Utility|servericon|Get the server icon|sp,serverpic,guildicon|1
Utility|membercount|Get total member count of the server|mc,members|1
Utility|poll|Create a yes/no poll||1
Utility|users|Checks total users Rem can see.||0
Utility|rickroll|Detects if a provided url is a rick-roll||0
Utility|hash|Hash a message with a given algorithm||0
Utility|invite|Get Rem invite links||0
Utility|tts|Convert text to speech and send as audio in the channel||1
Antinuke|unwhitelist|Remove a user from antinuke whitelist|unwl,antiunwl|1
Server|media|Setup Media channel, Media channel will not allow users to send messages other than media files.||1
Server|media setup|Sets up a media-only channel for the server|set,add|1
Server|media remove|Removes the current media-only channel|reset,delete|1
Server|media config|Shows the configured media-only channel|settings,show|1
Server|media bypass|Add/Remove user to bypass in Media only channel, Bypassed users can send messages in Media channel.||1
Server|media bypass add|Adds a user to the bypass list||1
Server|media bypass remove|Removes a user from the bypass list||1
Server|media bypass show|Shows the bypass list|list,view|1
Roleplay|hug|Hug someone sweetly||0
Roleplay|kiss|Kiss someone lovingly||0
Roleplay|cuddle|Cuddle someone warmly||0
Roleplay|pat|Pat someone gently||0
Roleplay|slap|Slap someone playfully||0
Roleplay|tickle|Tickle someone playfully||0
Roleplay|poke|Poke someone gently||0
Roleplay|wave|Wave at someone||0
Roleplay|dance|Dance with joy||0
Roleplay|cry|Cry sadly||0
Roleplay|laugh|Laugh heartily||0
Roleplay|smile|Smile happily||0
Roleplay|blush|Blush shyly||0
Roleplay|wink|Wink at someone||0
Roleplay|thumbsup|Give thumbs up||0
Roleplay|clap|Clap enthusiastically||0
Roleplay|bow|Bow respectfully||0
Roleplay|salute|Salute formally||0
Roleplay|facepalm|Facepalm in frustration||0
Roleplay|shrug|Shrug casually||0
Roleplay|sleep|Sleep peacefully||0
Roleplay|eat|Eat something delicious||0
Roleplay|drink|Drink something refreshing||0
Roleplay|run|Run quickly||0
Server|embed|Build and send a custom embed||1
Utility|timer|Starts a timer|tstart|1
Community|counting|Counting commands and management||1
Community|counting config|Configure counting settings||1
Community|counting leaderboard|Show server counting leaderboard||1
Community|counting global|Show global leaderboard across all servers||1
Community|counting stats|Show counting statistics||1
Community|counting achievements|Show counting achievements||1
Community|counting enable|Enable counting in this server||1
Community|counting disable|Disable counting in this server||1
Community|counting channel|Set the counting channel||1
Community|counting reset|Reset the counting to 0||1
Community|counting info|Show current counting information||1
Utility|steal|Steal emoji(s) or from a replied message|eadd|1
Automod|automod|Open the automod panel||1
Automod|automod enable|Enable Automod on the server.||1
Automod|automod punishment|Set the punishment for automod events.|punish|1
Automod|automod ignore|Manage whitelisted roles and channels for Automod.|exempt,whitelist,wl|1
Automod|automod ignore channel|Add a channel to the whitelist.||1
Automod|automod ignore role|Add a role to the whitelist.||1
Automod|automod ignore show|Show the whitelisted roles and channels.|view,list,config|1
Automod|automod ignore reset|Reset the whitelist.||1
Automod|automod unignore|Remove channels and roles from the whitelist.|unwhitelist,unwl|1
Automod|automod unignore channel|Remove a channel from the whitelist.||1
Automod|automod unignore role|Remove a role from the whitelist.||1
Automod|automod disable|Disable Automod in the server.||1
Automod|automod config|View Automod settings.|settings,show,view|1
Voice|voice|Voice moderation tools|vc|0
Voice|voice kick|Removes a user from the voice channel.||0
Voice|voice kickall|Disconnect all members from the voice channel.||0
Voice|voice mute|mute a member in voice channel .||0
Voice|voice unmute|Unmute a member in the voice channel.||0
Voice|voice muteall|Mute all members in a voice channel.||0
Voice|voice unmuteall|Unmute all members in a voice channel.||0
Voice|voice deafen|Deafen a user in a voice channel.||0
Voice|voice undeafen|Undeafen a User in a voice channel .||0
Voice|voice deafenall|Deafen all Ussr in a voice channel.||0
Voice|voice undeafenall|undeafen all member in a voice channel .||0
Voice|voice moveall|Move all members from the voice channel to the specified voice channel.||0
Voice|voice pullall|Move all members of ALL voice channels to a specified voice channel.||0
Voice|voice move|Move a member from one voice channel to another.||0
Voice|voice pull|Pull a member from one voice channel to yours.||0
Voice|voice lock|Locks the voice channel so no one can join.||0
Voice|voice unlock|Unlocks the voice channel so anyone can join.||0
Voice|voice private|Makes the voice channel private.||0
Voice|voice unprivate|Makes the voice channel public.||0
Server|autorole|Set roles given automatically on join|ar|0
Server|autorole humans|Configure autoroles for human members||0
Server|autorole bots|Configure autoroles for bots||0
Server|autorole config|Show current autorole settings|show,list|0
Server|autorole reset|Clear all autoroles||0
Server|welcome|Set up welcome messages|greet|0
Server|welcome setup|Configures a welcome message for new members joining the server.||0
Server|welcome reset|Resets and deletes the current welcome configuration for the server.|disable|0
Server|welcome channel|Sets the channel where welcome messages will be sent.||0
Server|welcome test|Sends a test welcome message to preview the setup.||0
Server|welcome config|Shows the current welcome configuration.||0
Server|welcome autodelete|Sets the auto-delete duration for the welcome message.|autodel|0
Server|welcome edit|Edits the current welcome settings for the server.||0
Community|giveaway|Shows the giveaway command guide.|giveaways|0
Community|gstart|Start a giveaway|giveaway-start|1
Community|gend|End a giveaway early. Usage: gend [message_id] or reply to its message.|giveaway-end|1
Community|greroll|Reroll a giveaway. Usage: greroll [message_id] or reply to its message.|giveaway-reroll|1
Antinuke|antinuke|Antinuke panel / enable / disable / setup|antiwizz,anti|1
Antinuke|an|Antinuke short alias group||0
Antinuke|an enable|Enable Antinuke||0
Antinuke|an disable|Disable Antinuke||0
Antinuke|an setup|Antinuke setup panel||0
Antinuke|an modules|Antinuke modules panel|module,mod|0
Antinuke|an logs|Create or show the private antinuke security log channel.|log|0
Antinuke|antinukelogs|Configure private antinuke logs.|anlogs|0
Voice|j2c|Join to create voice channels|jointocreate|0
Voice|j2c setup|Create the join-to-create channel and interface||0
Voice|j2c set|Use an existing channel as the join-to-create hub||0
Voice|j2c panel|Resend the voice control panel|interface,resend|0
Voice|j2c remove|Turn join-to-create off|off,disable|0
Voice|tempvoice|Manage your temporary voice channel (J2C).|tvc|0
Voice|tempvoice name|Rename your temp voice channel|rename|0
Voice|tempvoice limit|Set the user limit||0
Voice|tempvoice hide|Hide your channel from everyone||0
Voice|tempvoice unhide|Make your channel visible again|show|0
Voice|tempvoice lock|Lock your channel so nobody can join||0
Voice|tempvoice unlock|Unlock your channel||0
Voice|tempvoice mute|Mute a member in your channel||0
Voice|tempvoice unmute|Unmute a member in your channel||0
Voice|tempvoice deafen|Deafen a member in your channel||0
Voice|tempvoice undeafen|Undeafen a member in your channel||0
Voice|tempvoice permit|Allow a member to join your channel|allow|0
Voice|tempvoice ban|Ban a member from your channel||0
Voice|tempvoice claim|Claim an abandoned channel||0
Voice|tempvoice transfer|Transfer ownership to someone else||0
Voice|tempvoice delete|Delete your temp voice channel||0
Automod|blacklistword|Manage the list of banned words|blword|0
Automod|blacklistword add|Add a banned word||0
Automod|blacklistword remove|Remove a banned word||0
Automod|blacklistword reset|Clear every banned word||0
Automod|blacklistword config|Show the banned word list||0
Automod|blacklistword bypass|Manage who can bypass the word filter||0
Automod|blacklistword bypass add|Let a user bypass the word filter||0
Automod|blacklistword bypass remove|Remove a user from the bypass list||0
Automod|blacklistword bypass list|Show the bypass list||0
Antinuke|honeypot|Trap channel that kicks, bans, or quarantines spam bots.|hp|1
Antinuke|honeypot setup|Create the trap channel and enable the honeypot.||1
Antinuke|honeypot enable|Turn the honeypot on.||1
Antinuke|honeypot disable|Turn the honeypot off.||1
Antinuke|honeypot channel|Use an existing channel as the trap.||1
Antinuke|honeypot logchannel|Set or clear the detection log channel.|log|1
Antinuke|honeypot action|Kick, ban, or quarantine whoever posts in the trap.||1
Antinuke|honeypot settings|Show honeypot settings.|show,config|1
Antinuke|honeypot reset|Wipe this server's honeypot settings.||1
Antinuke|honeypot whitelist|Add/remove a user or role from the honeypot whitelist.|wl|1
Antinuke|quarantine|See and manage quarantined members.||1
Antinuke|quarantine release|Release a quarantined member.||1
Antinuke|quarantine add|Quarantine a member by hand.||1
Antinuke|quarantine sync|Hide every channel from the quarantine role again.||1
Community|tracking|Manage the tracking system||1
Community|tracking enable|Enable tracking features||1
Community|tracking disable|Disable tracking features||1
Community|tracking status|View comprehensive tracking system status||1
Community|tracking setup|Setup tracking for messages and invites||1
Community|tracking wipe|Wipe ALL tracking data for this server||1
Community|tracking export|Export tracking data in JSON or CSV format||1
Community|tracking import|Import tracking data from JSON format||1
Community|tracking messages|View detailed message statistics|m|1
Community|tracking invites|View detailed invite statistics|i|1
Community|tracking leaderboard|Display interactive tracking leaderboards||1
Community|tracking messagelb|Display all-time message leaderboard||1
Community|tracking dailylb|Display today's message leaderboard||1
Community|tracking invitelb|Display top inviters leaderboard||1
Community|tracking addmessages|Add messages to a user||1
Community|tracking resetmessages|Reset messages for a user||1
Community|tracking addinvites|Add invites to a user||1
Community|tracking resetinvites|Reset invites for a user||1
Community|tracking setlogchannel|Set invite log channel||1
Community|tracking myinvites|View users you've invited||1
Community|tracking resetall|Reset all tracking data for a user||1
Community|tracking testinvite|Test invite tracking system||1
Server|sticky|Sticky messages that repost after new activity||0
Server|sticky setup|Create a sticky message in a channel||0
Server|sticky remove|Remove a sticky message||0
Server|sticky list|List all sticky messages||0
Server|sticky toggle|Turn a sticky message on or off||0
Server|sticky edit|Edit a sticky message||0
Server|sticky config|View sticky message settings||0
Antinuke|whitelist|Open the whitelist system panel|wl,antiwl|1
Antinuke|whitelisted|Show whitelisted users and roles||0
Antinuke|whitelistlist|Show whitelist list|wlist,wllist|1
Antinuke|whitelistreset|Reset all whitelist entries|wlreset|1
Utility|help|Shows help about the bot and commands||1
Server|autoresponder|Manage autoresponders in the server.|aresp,autorespond|0
Server|autoresponder create|Create a new autoresponder.||0
Server|autoresponder delete|Delete an existing autoresponder.||0
Server|autoresponder edit|Edit an existing autoresponder.||0
Server|autoresponder config|List all autoresponders in the server.|list,show|0`.split("\n").map(l=>l.split("|"));
const cats=["All",...new Set(D.map(d=>d[0]))];let cat="All";
const cnt=c=>c=="All"?D.length:D.filter(d=>d[0]==c).length,esc=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;");
$("#ctabs").innerHTML=cats.map(c=>"<button class='tab"+(c=="All"?" on":"")+"' data-c='"+c+"'>"+c+" <span style='opacity:.6'>"+cnt(c)+"</span></button>").join("");
function rd(){const q=$("#q").value.trim().toLowerCase().replace(/^[\/!]/,""),r=D.filter(d=>(cat=="All"||d[0]==cat)&&(d[1]+" "+d[2]+" "+d[3]).toLowerCase().includes(q));
$("#cn").textContent=r.length+" command"+(r.length==1?"":"s");
$("#cl").innerHTML=r.map((d,k)=>{const i=d[1].indexOf(" "),sl=d[4]=="1",p=(sl?"/":CFG.prefix)+d[1],al=d[3]?d[3].split(",").map(x=>"<span class='al'>"+esc(x)+"</span>").join(""):"";
return "<div class='c' style='--i:"+Math.min(k,24)+"' data-p='"+esc(p)+"'><code>"+(sl?"/":CFG.prefix)+(i<0?d[1]:d[1].slice(0,i)+"<em>"+d[1].slice(i)+"</em>")+al+"</code><p>"+esc(d[2])+"</p><small>"+d[0]+" <span class='ty"+(sl?"":" pr")+"'>"+(sl?"SLASH":"PREFIX")+"</span></small></div>"}).join("")||"<p style='color:var(--mut)'>No commands match. Try another word or pick All.</p>"}
$("#ctabs").onclick=e=>{const t=e.target.closest(".tab");if(!t)return;cat=t.dataset.c;$$("#ctabs .tab").forEach(x=>x.classList.toggle("on",x===t));rd()};
$("#q").oninput=rd;
$("#cl").onclick=e=>{const r=e.target.closest(".c");if(!r)return;try{navigator.clipboard.writeText(r.dataset.p)}catch(z){}r.classList.add("cp");setTimeout(()=>r.classList.remove("cp"),1100)};rd();
addEventListener("keydown",e=>{if(e.key=="/"&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();$("#q").focus()}});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});$$(".rv").forEach(e=>io.observe(e));

/* docs */
const DOCS=[
["Start here","Set Rem up in three steps.","Invite Rem, move her role near the top of your role list, then arm every module with one command.",["<b>Invite</b> Rem and approve the permissions.","<b>Move her role up</b> so she can act on everyone below.","<b>Run setup</b> to arm every module and create a private log channel."],"&antinuke setup\n&antinuke modules\n&antinuke log #mod-logs","Rem acts on the executor of every audit log entry, so her role must sit above the people she may need to punish."],
["Antinuke","Real time protection for your server.","Rem reads the audit log as it happens. When someone crosses a limit she punishes the executor and puts back what they broke.",["<b>Bans, kicks and prune</b> are tied to whoever did them.","<b>Channels, roles and webhooks</b> are restored when deleted.","<b>Bot adds, @everyone pings, guild and integration edits</b> each have a module.","<b>Member updates</b> catch dangerous role grants."],"/antinuke\n/an enable\n/an modules\n/an logs","Each module can be switched on or off, and exempt users go in the whitelist."],
["Whitelist & owners","Trust a short list, not every admin.","Administrator alone does not exempt anyone. Only the owner, extra owners and whitelisted users skip a module.",["<b>Whitelist</b> exempts users or roles per module.","<b>Extra owners</b> get full trust without owning the server.","<b>Unwhitelist</b> removes an entry instantly."],"/whitelist\n/whitelisted\n/extraowner add @user\n/unwhitelist @user","Keep the extra owner list tiny. Anyone on it can change antinuke settings."],
["Backups","Restore the whole server when things go really wrong.","Backups store roles, channels, permissions and settings so a destroyed server can be rebuilt.",["<b>Create</b> and <b>verify</b> a backup, then <b>preview</b> it.","<b>Export</b> to JSON or <b>import</b> one back.","<b>Transfer</b> a backup to another user.","<b>Load</b> to restore by ID."],"/backup create\n/backup verify id:1042\n/backup load id:1042","Loading a backup rewrites the server. Preview it first."],
["Automod","Rules that punish repeat offenders.","Spam, links, invites, caps, mass mentions and emoji spam are filtered. Strikes climb from delete to timeout, kick and ban.",["<b>Punishment</b> sets what happens on a strike.","<b>Ignore</b> exempts roles and channels.","<b>Blacklist word</b> bans specific words, with a bypass list."],"/automod enable\n/automod punishment\n/automod ignore role @Staff\n&blacklistword add word","Run /automod config any time to see exactly what is active."],
["Honeypot","A trap for spam bots and hijacked accounts.","Rem makes a channel nobody should post in. Anyone who does is kicked, banned or quarantined.",["<b>Setup</b> creates the trap and turns it on.","<b>Action</b> picks kick, ban or quarantine.","<b>Quarantine</b> hides every channel from a member until released."],"/honeypot setup\n/honeypot action\n/quarantine release @user","Whitelist your staff so a stray message does not trip it."],
["Community tools","Everything around your members.","Tickets with transcripts, giveaways, leveling with rewards, counting, invite tracking, welcome messages and join to create voice.",["<b>Tickets:</b> panels, categories, claim, transcript.","<b>Leveling:</b> XP, role rewards, multipliers.","<b>Server:</b> welcome, autorole, autoresponder, sticky, vanity roles."],"/ticket setup\n/level rewards add\n&welcome setup\n/j2c setup","Browse every command, searchable, in the Commands section below."]];
(()=>{const dn=$("#dn"),da=$("#da"),slug=t=>t.toLowerCase().replace(/[^a-z]+/g,"-");let cur=0;
dn.innerHTML=DOCS.map((d,i)=>"<a href='#/docs/"+slug(d[0])+"' data-i='"+i+"'>"+d[0]+"</a>").join("");
function show(i){cur=i;const d=DOCS[i],n=DOCS[i+1],p=DOCS[i-1];$$("#dn a").forEach((a,k)=>{a.classList.toggle("on",k==i);if(k==i&&innerWidth<=800)dn.scrollTo({left:a.offsetLeft-(dn.clientWidth-a.offsetWidth)/2,behavior:"smooth"})});
da.innerHTML="<h3>"+d[0]+"</h3><p class='lede'>"+d[1]+" "+d[2]+"</p><h4>HOW IT WORKS</h4><ul>"+d[3].map(x=>"<li>"+x+"</li>").join("")+"</ul><h4>COMMANDS</h4><pre>"+d[4].replace(/&/g,"&amp;").replace(/\\\n/g,"\n")+"</pre><div class='nt'>"+d[5]+"</div><div class='pn'><span>"+(p?"<a href='#/docs/"+slug(p[0])+"' data-i='"+(i-1)+"'>← "+p[0]+"</a>":"")+"</span><span>"+(n?"<a href='#/docs/"+slug(n[0])+"' data-i='"+(i+1)+"'>"+n[0]+" →</a>":"")+"</span></div>"}
document.addEventListener("click",e=>{const a=e.target.closest("#dn a,.pn a");if(!a)return;e.preventDefault();show(+a.dataset.i);history.replaceState(null,"",a.getAttribute("href"));if(a.closest(".pn"))$("#dn").scrollIntoView({behavior:rm?"auto":"smooth",block:"start"})});
window.docsGo=s=>{const i=DOCS.findIndex(d=>slug(d[0])==s);show(i<0?0:i)};show(0)})();
if(CFG.docs)$$("[data-docs]").forEach(e=>e.href=CFG.docs);
/* effects */
$$(".tl").forEach(t=>{let k=0;const w=n=>[...n.childNodes].forEach(c=>{if(c.nodeType==3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(x=>{if(!x.trim())f.append(x);else{const s=document.createElement("span");s.className="wd";s.style.setProperty("--i",k++);s.textContent=x;f.append(s)}});c.replaceWith(f)}else if(c.nodeType==1)w(c)});w(t)});
$$(".ss .box,.bento .bx,.lad div").forEach((e,i)=>e.style.setProperty("--d",(i%4)*.08+"s"));
const cur=$("#cur"),pg=$("#pg");let tx=innerWidth/2,ty=200,cx=tx,cy=ty;
addEventListener("pointermove",e=>{tx=e.clientX;ty=e.clientY;const c=e.target.closest&&e.target.closest(".box,.bx,.c,.dn a");if(c){const r=c.getBoundingClientRect();c.style.setProperty("--mx",e.clientX-r.left+"px");c.style.setProperty("--my",e.clientY-r.top+"px")}},{passive:true});
(function f(){cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;cur.style.transform="translate("+cx+"px,"+cy+"px)";requestAnimationFrame(f)})();
addEventListener("scroll",()=>{const m=document.documentElement.scrollHeight-innerHeight;pg.style.transform="scaleX("+(m>0?scrollY/m:0)+")"},{passive:true});
document.addEventListener("pointermove",e=>{if(rm||e.pointerType!="mouse")return;const b=e.target.closest(".btn,.ib");$$(".btn,.ib").forEach(x=>{if(x!==b)x.style.translate=""});if(!b)return;const r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.18)+"px "+((e.clientY-r.top-r.height/2)*.25)+"px"});
/* nav, hub, feature links */
const tn=$("#tn"),hb=$("#hb"),menu=$("#menu"),up=$("#up");
hb.onclick=()=>hb.setAttribute("aria-expanded",menu.classList.toggle("open"));
menu.onclick=()=>{menu.classList.remove("open");hb.setAttribute("aria-expanded","false")};
addEventListener("scroll",()=>{tn.classList.toggle("min",scrollY>120);up.classList.toggle("show",scrollY>500)},{passive:true});
up.onclick=()=>scrollTo({top:0,behavior:rm?"auto":"smooth"});
$$("[data-go]").forEach(el=>el.onclick=()=>{$("#q").value="";const t=$$("#ctabs .tab").find(x=>x.dataset.c===el.dataset.go);if(t)t.click();if(location.hash==="#/commands")scrollTo({top:0});else location.hash="#/commands"});

/* logo pixel assembly: only draws the image, so no CORS access is needed */
const LOGO="https://file.garden/at4pRZh_cpzoYuI0/file_00000000379c8209b42d648e9869d443.png";
function tiles(cv,img,fill){
  const W=cv.clientWidth,H=cv.clientHeight,d=Math.min(devicePixelRatio||1,2);cv.width=W*d;cv.height=H*d;
  const g=cv.getContext("2d");g.setTransform(d,0,0,d,0,0);
  const iw=img.naturalWidth,ih=img.naturalHeight,k=Math.min(W*fill/iw,H*fill/ih),w=iw*k,h=ih*k,x0=(W-w)/2,y0=(H-h)/2;
  const nx=w>=h?48:Math.max(1,Math.round(48*w/h)),ny=h>w?48:Math.max(1,Math.round(48*h/w)),tw=w/nx,th=h/ny,P=[];
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=Math.random()*6.283,r=60+Math.random()*Math.max(W,H)*.45;
    P.push({sx:i*iw/nx,sy:j*ih/ny,x:x0+i*tw,y:y0+j*th,fx:Math.cos(a)*r,fy:Math.sin(a)*r,delay:(1-j/ny)*.65+Math.random()*.35,ox:0,oy:0})}
  return{g,img,W,H,w,h,x0,y0,tw,th,sw:iw/nx,sh:ih/ny,P};
}
function draw(S,t){
  const{g,img,W,H,tw,th,sw,sh,P}=S;g.clearRect(0,0,W,H);
  if(t>=2500&&!P.some(p=>p.ox||p.oy)){g.drawImage(img,S.x0,S.y0,S.w,S.h);return}
  for(const p of P){const k=Math.max(0,Math.min(1,(t-p.delay*1500)/900));if(!k)continue;const e=1-Math.pow(1-k,4),z=.3+.7*e;
    g.globalAlpha=Math.min(1,k*2);g.drawImage(img,p.sx,p.sy,sw,sh,p.x+p.ox+p.fx*(1-e),p.y+p.oy+p.fy*(1-e),tw*z+.6,th*z+.6)}
  g.globalAlpha=1;
}
/* intro: the logo is written in from left to right with a soft fading edge */
function reveal(S,q){
  const{g,img,W,H,x0,y0,w,h}=S,soft=Math.max(36,w*.14),edge=x0+(w+soft)*q;
  g.clearRect(0,0,W,H);g.save();g.beginPath();g.rect(x0,y0,Math.max(0,Math.min(w,edge-x0)),h);g.clip();
  g.drawImage(img,x0,y0,w,h);
  const m=g.createLinearGradient(edge-soft,0,edge,0);m.addColorStop(0,"rgba(0,0,0,0)");m.addColorStop(1,"#000");
  g.globalCompositeOperation="destination-out";g.fillStyle=m;g.fillRect(edge-soft,y0,soft,h);
  g.restore();
}
let logo;
function heroPixels(){
  const cv=$("#hc"),S=tiles(cv,logo,.96);let raf=0;draw(S,1e6);
  const tick=()=>{let moving=false;for(const p of S.P){p.ox*=.88;p.oy*=.88;if(Math.abs(p.ox)+Math.abs(p.oy)>.4)moving=true;else p.ox=p.oy=0}draw(S,1e6);raf=moving?requestAnimationFrame(tick):0};
  cv.onpointermove=cv.onpointerdown=e=>{if(rm)return;const r=cv.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;
    for(const p of S.P){const dx=p.x-mx,dy=p.y-my,l=Math.hypot(dx,dy)||1;if(l<46){p.ox=dx/l*(46-l);p.oy=dy/l*(46-l)}}if(!raf)raf=requestAnimationFrame(tick)};
}

/* ===== routes, subdomain views and page-turn transition ===== */
(()=>{
const TITLES={home:"Rem AIO Bot · Discord Anti-Nuke, Anti-Raid and Moderation Bot",docs:"Docs · Rem",commands:"Commands · Rem",terms:"Terms of Service · Rem",privacy:"Privacy Policy · Rem"};
const NAMES={home:"Rem",docs:"Docs",commands:"Commands",terms:"Terms",privacy:"Privacy"};
const ALIAS={features:"home",setup:"home",invite:"home",top:"home","":"home",home:"home",docs:"docs",commands:"commands",terms:"terms",tos:"terms",privacy:"privacy"};
const HOMESEC={features:1,setup:1,invite:1};
function parse(){
  let h=decodeURIComponent(location.hash||"").replace(/^#\/?/,"").replace(/\/$/,"");
  if(!h){const p=location.hostname.split(".");if(p.length>2&&ALIAS[p[0]]!==undefined&&p[0]!=="www")h=p[0]}
  if(h.startsWith("docs-"))h="docs/"+h.slice(5);
  const[a,b]=h.split("/"),v=ALIAS[a]||"home";
  return{v,sec:HOMESEC[a]?a:"",sub:b||""}
}
let cur=null,busy=false,again=false;
const pt=$("#pt"),ptp=$("#ptp"),ptl=$("#ptl"),sleep=ms=>new Promise(r=>setTimeout(r,ms));
function apply(r,smooth){
  const b=document.body;b.dataset.view=r.v;
  $$("[data-v]").forEach(el=>el.hidden=!el.dataset.v.split(" ").includes(r.v));
  document.title=TITLES[r.v];
  if(r.v==="docs")window.docsGo&&docsGo(r.sub);
  $$(".tl2 a:not([data-invite])").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#/"+r.v));
  menu.classList.remove("open");hb.setAttribute("aria-expanded","false");
  if(r.v==="home"&&logo&&cur!=="home")heroPixels();
  const t=r.sec&&$("#"+r.sec);
  if(t)t.scrollIntoView({behavior:smooth&&!rm?"smooth":"auto"});else scrollTo({top:0,behavior:"auto"});
  cur=r.v;
}
async function turn(r){
  ptl.textContent=NAMES[r.v];pt.classList.add("on");
  await ptp.animate([{transform:"rotateY(-180deg)"},{transform:"rotateY(0deg)"}],{duration:620,easing:"cubic-bezier(.5,0,.25,1)",fill:"forwards"}).finished;
  apply(r,false);await sleep(220);
  await ptp.animate([{transform:"rotateY(0deg)"},{transform:"rotateY(-180deg)"}],{duration:860,easing:"cubic-bezier(.65,0,.25,1)",fill:"forwards"}).finished;
  pt.classList.remove("on");
}
async function route(first){
  const r=parse();
  if(first||rm){apply(r,false);return}
  if(busy){again=true;return}
  if(r.v===cur){apply(r,true);return}
  busy=true;try{await turn(r)}catch(z){apply(r,false);pt.classList.remove("on")}busy=false;
  if(again){again=false;route()}
}
addEventListener("hashchange",()=>route());
route(true);
})();
(async()=>{
  const el=$("#intro"),root=document.documentElement;let done=false,lw=innerWidth,guard;
  let ready2=false;const enter=()=>{if(done)return;done=true;clearTimeout(guard);removeEventListener("pointerdown",enter);removeEventListener("keydown",enter);el.classList.add("out");root.classList.remove("lock");setTimeout(()=>el.remove(),800)};
  root.classList.add("lock");el.style.cursor="pointer";addEventListener("pointerdown",enter);addEventListener("keydown",enter);
  try{
    const img=new Image();
    const ready=new Promise((ok,no)=>{img.onload=ok;img.onerror=no});img.src=LOGO;
    let wait;await Promise.race([ready,new Promise((_,no)=>wait=setTimeout(no,8000))]);clearTimeout(wait);
    logo=img;heroPixels();addEventListener("resize",()=>{if(innerWidth!==lw){lw=innerWidth;heroPixels()}});
    if(rm){enter();return}
        const S=tiles($("#ic"),img,.82);let t0;
    const f=now=>{if(done)return;t0??=now;const t=now-t0,p=Math.max(0,Math.min(1,(t-250)/2200));reveal(S,p<.5?2*p*p:1-Math.pow(2-2*p,2)/2);if(t<3300)requestAnimationFrame(f)};
    requestAnimationFrame(f);
  }catch(z){$(".px").innerHTML="<img alt='Rem' src='"+LOGO+"'>";enter()}
})();
