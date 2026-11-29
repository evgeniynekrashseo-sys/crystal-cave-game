import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');

test('Android 2026 shipping configuration targets API 36 with minimal platform permissions',()=>{
 const variables=read('android/variables.gradle');
 const manifest=read('android/app/src/main/AndroidManifest.xml');
 const app=read('android/app/build.gradle');
 const target=Number(variables.match(/targetSdkVersion\s*=\s*(\d+)/)?.[1]);
 const compiled=Number(variables.match(/compileSdkVersion\s*=\s*(\d+)/)?.[1]);
 assert(target>=36,'2026 new app updates require Android API level 36');
 assert(compiled>=target,'Compile SDK must support target SDK');
 assert.match(app,/applicationId "com\.digitaldavinci\.chemlab"/);
 assert.match(manifest,/android:exported="false"/,'FileProvider must not be exported');
 const permissions=[...manifest.matchAll(/<uses-permission android:name="([^"]+)"/g)].map(x=>x[1]);
 assert.deepEqual(permissions,['android.permission.INTERNET'],'Do not introduce tracking/sensitive permissions unnoticed');
});
test('Android backup caveat is disclosed without silently deleting player progress',()=>{
 const manifest=read('android/app/src/main/AndroidManifest.xml');
 const privacy=read('scripts/lab-privacy.html');
 const published=read('dist/lab/privacy.html');
 if(manifest.includes('android:allowBackup="true"')){
  assert.match(privacy,/system-managed backups/);
  assert.match(privacy,/системні резервні копії/);
  assert.match(published,/system-managed backups/);
 }
 assert.match(published,/No account is needed/);
});
test('iOS basic package and privacy policy remain consistent with the city-free edition',()=>{
 const plist=read('ios/App/App/Info.plist');
 const privacy=read('dist/lab/privacy.html');
 const lab=read('dist/lab/release.json');
 assert.match(plist,/<key>ITSAppUsesNonExemptEncryption<\/key>\s*<false\/>/);
 assert.match(plist,/<key>CFBundleDisplayName<\/key>/);
 assert.match(privacy,/without an advertising SDK/);
 assert.equal(JSON.parse(lab).city,false);
 assert.equal(JSON.parse(lab).storagePrefix,'chemlab_lab_');
});
