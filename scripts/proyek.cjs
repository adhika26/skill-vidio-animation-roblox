const fs=require('node:fs'),path=require('node:path')
const [target,part,duration]=process.argv.slice(2)
if(!target||!Number.isInteger(+part)||+part<1||!(+duration>0&&Number.isInteger(+duration*30)))throw Error('node proyek.cjs folder-serial nomor-part detik')
const root=path.resolve(target),folder=path.join(root,'Part-'+String(+part).padStart(2,'0'))
if(fs.existsSync(folder))throw Error('Bagian sudah ada. Gunakan folder yang ada untuk revisi atau pilih folder versi baru.')
if(+part>1&&!fs.existsSync(path.join(root,'KONTINUITAS.md')))throw Error('Periksa lokasi dan catatan serial lebih dulu.')
const template=path.join(__dirname,'../assets/studio')
fs.mkdirSync(folder,{recursive:true})
for(const file of fs.readdirSync(template)){
 if(fs.statSync(path.join(template,file)).isFile())fs.copyFileSync(path.join(template,file),path.join(folder,file),fs.constants.COPYFILE_EXCL)
}
let config={serial:path.basename(root),part:+part,seconds:+duration,voice:'narator.mp3',cuts:[[0,0,'awal']],test:[],seed:require('node:crypto').randomInt(1,2147483647),gainVoice:1.8,gainFX:1.5}
fs.writeFileSync(path.join(folder,'episode.json'),JSON.stringify(config,null,2))
console.log('Alat studio siap di '+folder+'. Buat scene.js dan efek.cjs berdasarkan brief. Tidak ada video yang dirender.')
