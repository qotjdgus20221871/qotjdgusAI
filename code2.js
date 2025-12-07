gdjs._51Code = {};
gdjs._51Code.localVariables = [];
gdjs._51Code.idToCallbackMap = new Map();
gdjs._51Code.GDGroundObjects1= [];
gdjs._51Code.GDGroundObjects2= [];
gdjs._51Code.GDGroundObjects3= [];
gdjs._51Code.GDObstacleObjects1= [];
gdjs._51Code.GDObstacleObjects2= [];
gdjs._51Code.GDObstacleObjects3= [];
gdjs._51Code.GDPushableBoxObjects1= [];
gdjs._51Code.GDPushableBoxObjects2= [];
gdjs._51Code.GDPushableBoxObjects3= [];
gdjs._51Code.GDSkyboxObjects1= [];
gdjs._51Code.GDSkyboxObjects2= [];
gdjs._51Code.GDSkyboxObjects3= [];
gdjs._51Code.GDPlayerObjects1= [];
gdjs._51Code.GDPlayerObjects2= [];
gdjs._51Code.GDPlayerObjects3= [];
gdjs._51Code.GDControlsToggleObjects1= [];
gdjs._51Code.GDControlsToggleObjects2= [];
gdjs._51Code.GDControlsToggleObjects3= [];
gdjs._51Code.GDAI_9595headObjects1= [];
gdjs._51Code.GDAI_9595headObjects2= [];
gdjs._51Code.GDAI_9595headObjects3= [];
gdjs._51Code.GDbedObjects1= [];
gdjs._51Code.GDbedObjects2= [];
gdjs._51Code.GDbedObjects3= [];
gdjs._51Code.GDinvisible_9595wallObjects1= [];
gdjs._51Code.GDinvisible_9595wallObjects2= [];
gdjs._51Code.GDinvisible_9595wallObjects3= [];
gdjs._51Code.GDTVObjects1= [];
gdjs._51Code.GDTVObjects2= [];
gdjs._51Code.GDTVObjects3= [];
gdjs._51Code.GDTV_9595ScreenObjects1= [];
gdjs._51Code.GDTV_9595ScreenObjects2= [];
gdjs._51Code.GDTV_9595ScreenObjects3= [];
gdjs._51Code.GDtableObjects1= [];
gdjs._51Code.GDtableObjects2= [];
gdjs._51Code.GDtableObjects3= [];
gdjs._51Code.GDtreeObjects1= [];
gdjs._51Code.GDtreeObjects2= [];
gdjs._51Code.GDtreeObjects3= [];
gdjs._51Code.GDtable_95952Objects1= [];
gdjs._51Code.GDtable_95952Objects2= [];
gdjs._51Code.GDtable_95952Objects3= [];
gdjs._51Code.GDDoughnutObjects1= [];
gdjs._51Code.GDDoughnutObjects2= [];
gdjs._51Code.GDDoughnutObjects3= [];
gdjs._51Code.GDpicnic_9595setObjects1= [];
gdjs._51Code.GDpicnic_9595setObjects2= [];
gdjs._51Code.GDpicnic_9595setObjects3= [];
gdjs._51Code.GD_9552293_9551109Objects1= [];
gdjs._51Code.GD_9552293_9551109Objects2= [];
gdjs._51Code.GD_9552293_9551109Objects3= [];
gdjs._51Code.GDdeskObjects1= [];
gdjs._51Code.GDdeskObjects2= [];
gdjs._51Code.GDdeskObjects3= [];
gdjs._51Code.GDNewTiledSpriteObjects1= [];
gdjs._51Code.GDNewTiledSpriteObjects2= [];
gdjs._51Code.GDNewTiledSpriteObjects3= [];
gdjs._51Code.GDFadeblackObjects1= [];
gdjs._51Code.GDFadeblackObjects2= [];
gdjs._51Code.GDFadeblackObjects3= [];
gdjs._51Code.GDMusic_9595managerObjects1= [];
gdjs._51Code.GDMusic_9595managerObjects2= [];
gdjs._51Code.GDMusic_9595managerObjects3= [];
gdjs._51Code.GDFadeblack2Objects1= [];
gdjs._51Code.GDFadeblack2Objects2= [];
gdjs._51Code.GDFadeblack2Objects3= [];
gdjs._51Code.GDFadeblack3Objects1= [];
gdjs._51Code.GDFadeblack3Objects2= [];
gdjs._51Code.GDFadeblack3Objects3= [];
gdjs._51Code.GDFadeblack4Objects1= [];
gdjs._51Code.GDFadeblack4Objects2= [];
gdjs._51Code.GDFadeblack4Objects3= [];
gdjs._51Code.GDFadeblack5Objects1= [];
gdjs._51Code.GDFadeblack5Objects2= [];
gdjs._51Code.GDFadeblack5Objects3= [];


gdjs._51Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
{/* Unknown object - skipped. */}
{/* Unknown object - skipped. */}
{/* Unknown object - skipped. */}
}

}


};gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs._51Code.GDPlayerObjects1});
gdjs._51Code.eventsList1 = function(runtimeScene) {

{



}


{

gdjs.copyArray(gdjs._51Code.GDControlsToggleObjects1, gdjs._51Code.GDControlsToggleObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._51Code.GDControlsToggleObjects2.length;i<l;++i) {
    if ( gdjs._51Code.GDControlsToggleObjects2[i].IsChecked(null) ) {
        isConditionTrue_0 = true;
        gdjs._51Code.GDControlsToggleObjects2[k] = gdjs._51Code.GDControlsToggleObjects2[i];
        ++k;
    }
}
gdjs._51Code.GDControlsToggleObjects2.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("Touch");
}
{/* Unknown object - skipped. */}
{/* Unknown object - skipped. */}
}

}


{



}


{

/* Reuse gdjs._51Code.GDControlsToggleObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._51Code.GDControlsToggleObjects1.length;i<l;++i) {
    if ( !(gdjs._51Code.GDControlsToggleObjects1[i].IsChecked(null)) ) {
        isConditionTrue_0 = true;
        gdjs._51Code.GDControlsToggleObjects1[k] = gdjs._51Code.GDControlsToggleObjects1[i];
        ++k;
    }
}
gdjs._51Code.GDControlsToggleObjects1.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("Keyboard");
}
{/* Unknown object - skipped. */}
{/* Unknown object - skipped. */}
}

}


};gdjs._51Code.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("ControlsToggle"), gdjs._51Code.GDControlsToggleObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._51Code.GDControlsToggleObjects1.length;i<l;++i) {
    if ( gdjs._51Code.GDControlsToggleObjects1[i].HasJustBeenToggled(null) ) {
        isConditionTrue_0 = true;
        gdjs._51Code.GDControlsToggleObjects1[k] = gdjs._51Code.GDControlsToggleObjects1[i];
        ++k;
    }
}
gdjs._51Code.GDControlsToggleObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs._51Code.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDControlsToggleObjects1Objects = Hashtable.newFrom({"ControlsToggle": gdjs._51Code.GDControlsToggleObjects1});
gdjs._51Code.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
/* Unknown object - skipped. */if (isConditionTrue_0) {
isConditionTrue_0 = false;
/* Unknown object - skipped. */}
if (isConditionTrue_0) {
{gdjs.evtsExt__MousePointerLock__RequestPointerLock.func(runtimeScene, null);
}
}

}


};gdjs._51Code.eventsList4 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
/* Unknown object - skipped. */if (isConditionTrue_0) {
{/* Unknown object - skipped. */}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(10976212);
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs._51Code.eventsList3(runtimeScene);} //End of subevents
}

}


};gdjs._51Code.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("ControlsToggle"), gdjs._51Code.GDControlsToggleObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Touch");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDControlsToggleObjects1Objects, runtimeScene, true, true);
}
if (isConditionTrue_0) {

{ //Subevents
gdjs._51Code.eventsList4(runtimeScene);} //End of subevents
}

}


};gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDControlsToggleObjects1Objects = Hashtable.newFrom({"ControlsToggle": gdjs._51Code.GDControlsToggleObjects1});
gdjs._51Code.eventsList6 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("ControlsToggle"), gdjs._51Code.GDControlsToggleObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Keyboard");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDControlsToggleObjects1Objects, runtimeScene, true, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtsExt__MousePointerLock__isPointerLocked.func(runtimeScene, null));
}
}
}
if (isConditionTrue_0) {
{gdjs.evtsExt__MousePointerLock__RequestPointerLock.func(runtimeScene, null);
}
}

}


};gdjs._51Code.asyncCallback10982820 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs._51Code.localVariables);
gdjs.copyArray(runtimeScene.getObjects("Fadeblack"), gdjs._51Code.GDFadeblackObjects2);
{for(var i = 0, len = gdjs._51Code.GDFadeblackObjects2.length ;i < len;++i) {
    gdjs._51Code.GDFadeblackObjects2[i].getBehavior("Opacity").setOpacity(gdjs._51Code.GDFadeblackObjects2[i].getBehavior("Opacity").getOpacity() - (255 / (6000 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene))));
}
}
gdjs._51Code.localVariables.length = 0;
}
gdjs._51Code.idToCallbackMap.set(10982820, gdjs._51Code.asyncCallback10982820);
gdjs._51Code.eventsList7 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs._51Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs._51Code.asyncCallback10982820(runtimeScene, asyncObjectsList)), 10982820, asyncObjectsList);
}
}

}


};gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs._51Code.GDPlayerObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDinvisible_95959595wallObjects1Objects = Hashtable.newFrom({"invisible_wall": gdjs._51Code.GDinvisible_9595wallObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDinvisible_95959595wallObjects1Objects = Hashtable.newFrom({"invisible_wall": gdjs._51Code.GDinvisible_9595wallObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs._51Code.GDPlayerObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDTVObjects1Objects = Hashtable.newFrom({"TV": gdjs._51Code.GDTVObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDTVObjects1Objects = Hashtable.newFrom({"TV": gdjs._51Code.GDTVObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs._51Code.GDPlayerObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDAI_95959595headObjects1Objects = Hashtable.newFrom({"AI_head": gdjs._51Code.GDAI_9595headObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDAI_95959595headObjects1Objects = Hashtable.newFrom({"AI_head": gdjs._51Code.GDAI_9595headObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs._51Code.GDPlayerObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDDoughnutObjects1Objects = Hashtable.newFrom({"Doughnut": gdjs._51Code.GDDoughnutObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs._51Code.GDPlayerObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDDoughnutObjects1Objects = Hashtable.newFrom({"Doughnut": gdjs._51Code.GDDoughnutObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs._51Code.GDPlayerObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDDoughnutObjects1Objects = Hashtable.newFrom({"Doughnut": gdjs._51Code.GDDoughnutObjects1});
gdjs._51Code.asyncCallback10992828 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs._51Code.localVariables);
{gdjs.evtTools.sound.playSound(runtimeScene, "good morning baby, how are you?.mp3", false, 65, 1);
}
gdjs._51Code.localVariables.length = 0;
}
gdjs._51Code.idToCallbackMap.set(10992828, gdjs._51Code.asyncCallback10992828);
gdjs._51Code.eventsList8 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs._51Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(3), (runtimeScene) => (gdjs._51Code.asyncCallback10992828(runtimeScene, asyncObjectsList)), 10992828, asyncObjectsList);
}
}

}


};gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs._51Code.GDPlayerObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDAI_95959595headObjects1Objects = Hashtable.newFrom({"AI_head": gdjs._51Code.GDAI_9595headObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs._51Code.GDPlayerObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDtableObjects1Objects = Hashtable.newFrom({"table": gdjs._51Code.GDtableObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs._51Code.GDPlayerObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDdeskObjects1Objects = Hashtable.newFrom({"desk": gdjs._51Code.GDdeskObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs._51Code.GDPlayerObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDpicnic_95959595setObjects1Objects = Hashtable.newFrom({"picnic_set": gdjs._51Code.GDpicnic_9595setObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs._51Code.GDPlayerObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GD_95959552293_95959551109Objects1Objects = Hashtable.newFrom({"책장": gdjs._51Code.GD_9552293_9551109Objects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs._51Code.GDPlayerObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDbedObjects1Objects = Hashtable.newFrom({"bed": gdjs._51Code.GDbedObjects1});
gdjs._51Code.asyncCallback11007956 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs._51Code.localVariables);
gdjs.copyArray(runtimeScene.getObjects("AI_head"), gdjs._51Code.GDAI_9595headObjects2);
{for(var i = 0, len = gdjs._51Code.GDAI_9595headObjects2.length ;i < len;++i) {
    gdjs._51Code.GDAI_9595headObjects2[i].addPolarForce((gdjs._51Code.GDAI_9595headObjects2[i].getAngle()) - 90, 150, 1);
}
}
gdjs._51Code.localVariables.length = 0;
}
gdjs._51Code.idToCallbackMap.set(11007956, gdjs._51Code.asyncCallback11007956);
gdjs._51Code.eventsList9 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs._51Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.7), (runtimeScene) => (gdjs._51Code.asyncCallback11007956(runtimeScene, asyncObjectsList)), 11007956, asyncObjectsList);
}
}

}


};gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs._51Code.GDPlayerObjects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDbedObjects1Objects = Hashtable.newFrom({"bed": gdjs._51Code.GDbedObjects1});
gdjs._51Code.asyncCallback11009276 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs._51Code.localVariables);
gdjs._51Code.localVariables.length = 0;
}
gdjs._51Code.idToCallbackMap.set(11009276, gdjs._51Code.asyncCallback11009276);
gdjs._51Code.eventsList10 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs._51Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(4), (runtimeScene) => (gdjs._51Code.asyncCallback11009276(runtimeScene, asyncObjectsList)), 11009276, asyncObjectsList);
}
}

}


};gdjs._51Code.eventsList11 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._51Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs._51Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs._51Code.GDPlayerObjects1[i].hide();
}
}

{ //Subevents
gdjs._51Code.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._51Code.GDPlayerObjects1);
{gdjs.evtsExt__FirstPersonCamera__LookFromObjectEyes.func(runtimeScene, gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects, "", null);
}
{gdjs.scene3d.camera.setCameraZ(runtimeScene, gdjs.scene3d.camera.getCameraZ(runtimeScene, "", 0) + (64), "", 0);
}
}

}


{


gdjs._51Code.eventsList2(runtimeScene);
}


{


gdjs._51Code.eventsList5(runtimeScene);
}


{


gdjs._51Code.eventsList6(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Fadeblack3"), gdjs._51Code.GDFadeblack3Objects1);
{for(var i = 0, len = gdjs._51Code.GDFadeblack3Objects1.length ;i < len;++i) {
    gdjs._51Code.GDFadeblack3Objects1[i].getBehavior("Opacity").setOpacity(0);
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Fadeblack"), gdjs._51Code.GDFadeblackObjects1);
{for(var i = 0, len = gdjs._51Code.GDFadeblackObjects1.length ;i < len;++i) {
    gdjs._51Code.GDFadeblackObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
}

}


{


let isConditionTrue_0 = false;
{

{ //Subevents
gdjs._51Code.eventsList7(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("invisible_wall"), gdjs._51Code.GDinvisible_9595wallObjects1);
{for(var i = 0, len = gdjs._51Code.GDinvisible_9595wallObjects1.length ;i < len;++i) {
    gdjs._51Code.GDinvisible_9595wallObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._51Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("invisible_wall"), gdjs._51Code.GDinvisible_9595wallObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects, gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDinvisible_95959595wallObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs._51Code.GDPlayerObjects1 */
/* Reuse gdjs._51Code.GDinvisible_9595wallObjects1 */
{for(var i = 0, len = gdjs._51Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs._51Code.GDPlayerObjects1[i].separateFromObjectsList(gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDinvisible_95959595wallObjects1Objects, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._51Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("TV"), gdjs._51Code.GDTVObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects, gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDTVObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs._51Code.GDPlayerObjects1 */
/* Reuse gdjs._51Code.GDTVObjects1 */
{for(var i = 0, len = gdjs._51Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs._51Code.GDPlayerObjects1[i].separateFromObjectsList(gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDTVObjects1Objects, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("AI_head"), gdjs._51Code.GDAI_9595headObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._51Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects, gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDAI_95959595headObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs._51Code.GDAI_9595headObjects1 */
/* Reuse gdjs._51Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs._51Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs._51Code.GDPlayerObjects1[i].separateFromObjectsList(gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDAI_95959595headObjects1Objects, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TV_Screen"), gdjs._51Code.GDTV_9595ScreenObjects1);
{for(var i = 0, len = gdjs._51Code.GDTV_9595ScreenObjects1.length ;i < len;++i) {
    gdjs._51Code.GDTV_9595ScreenObjects1[i].setZOrder(1000);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("AI_head"), gdjs._51Code.GDAI_9595headObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._51Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs._51Code.GDAI_9595headObjects1.length ;i < len;++i) {
    gdjs._51Code.GDAI_9595headObjects1[i].getBehavior("Object3D").turnAroundZ(gdjs.evtTools.common.angleBetweenPositions((gdjs._51Code.GDAI_9595headObjects1[i].getX()), (gdjs._51Code.GDAI_9595headObjects1[i].getY()), (( gdjs._51Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs._51Code.GDPlayerObjects1[0].getX()), (( gdjs._51Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs._51Code.GDPlayerObjects1[0].getY())) - (gdjs._51Code.GDAI_9595headObjects1[i].getAngle()) - 270);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("AI_head"), gdjs._51Code.GDAI_9595headObjects1);
{for(var i = 0, len = gdjs._51Code.GDAI_9595headObjects1.length ;i < len;++i) {
    gdjs._51Code.GDAI_9595headObjects1[i].getBehavior("Object3D").setZ((gdjs._51Code.GDAI_9595headObjects1[i].getZ()) + Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 2) * 0.3);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Obstacle"), gdjs._51Code.GDObstacleObjects1);
{for(var i = 0, len = gdjs._51Code.GDObstacleObjects1.length ;i < len;++i) {
    gdjs._51Code.GDObstacleObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Doughnut"), gdjs._51Code.GDDoughnutObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._51Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects, gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDDoughnutObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "eat-323883.mp3", false, 50, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Doughnut"), gdjs._51Code.GDDoughnutObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._51Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects, gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDDoughnutObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "can I have some too (합침).mp3", false, 65, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Doughnut"), gdjs._51Code.GDDoughnutObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._51Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects, gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDDoughnutObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs._51Code.GDDoughnutObjects1 */
{for(var i = 0, len = gdjs._51Code.GDDoughnutObjects1.length ;i < len;++i) {
    gdjs._51Code.GDDoughnutObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs._51Code.eventsList8(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("AI_head"), gdjs._51Code.GDAI_9595headObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._51Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects, gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDAI_95959595headObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(12).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(10994660);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Hey! Be careful not to bump into me!.mp3", false, 65, 1);
}
{runtimeScene.getGame().getVariables().getFromIndex(12).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._51Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("table"), gdjs._51Code.GDtableObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects, gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDtableObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(10996772);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "haha, look TV Isn't that really funny?.mp3", false, 65, 1);
}
{runtimeScene.getGame().getVariables().getFromIndex(13).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._51Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("desk"), gdjs._51Code.GDdeskObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects, gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDdeskObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(14).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(10999100);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Are you studying? Oh my goodness, come on!.mp3", false, 65, 1);
}
{runtimeScene.getGame().getVariables().getFromIndex(14).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._51Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("picnic_set"), gdjs._51Code.GDpicnic_9595setObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects, gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDpicnic_95959595setObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(15).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11001428);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Oh, The weather today is perfect for a picnic, isn't it?.mp3", false, 65, 1);
}
{runtimeScene.getGame().getVariables().getFromIndex(15).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._51Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("책장"), gdjs._51Code.GD_9552293_9551109Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects, gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GD_95959552293_95959551109Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(16).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11003868);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Are you going to read a book? If so, how about that one?.mp3", false, 65, 1);
}
{runtimeScene.getGame().getVariables().getFromIndex(16).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._51Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("bed"), gdjs._51Code.GDbedObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects, gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDbedObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(17).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11006308);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "then are you really human (합본).mp3", false, 65, 1);
}
{runtimeScene.getGame().getVariables().getFromIndex(17).setNumber(1);
}

{ //Subevents
gdjs._51Code.eventsList9(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._51Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("bed"), gdjs._51Code.GDbedObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDPlayerObjects1Objects, gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDbedObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Fadeblack3"), gdjs._51Code.GDFadeblack3Objects1);
{for(var i = 0, len = gdjs._51Code.GDFadeblack3Objects1.length ;i < len;++i) {
    gdjs._51Code.GDFadeblack3Objects1[i].getBehavior("Opacity").setOpacity(gdjs._51Code.GDFadeblack3Objects1[i].getBehavior("Opacity").getOpacity() + (255 / (10000 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene))));
}
}

{ //Subevents
gdjs._51Code.eventsList10(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs._51Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._51Code.GDGroundObjects1.length = 0;
gdjs._51Code.GDGroundObjects2.length = 0;
gdjs._51Code.GDGroundObjects3.length = 0;
gdjs._51Code.GDObstacleObjects1.length = 0;
gdjs._51Code.GDObstacleObjects2.length = 0;
gdjs._51Code.GDObstacleObjects3.length = 0;
gdjs._51Code.GDPushableBoxObjects1.length = 0;
gdjs._51Code.GDPushableBoxObjects2.length = 0;
gdjs._51Code.GDPushableBoxObjects3.length = 0;
gdjs._51Code.GDSkyboxObjects1.length = 0;
gdjs._51Code.GDSkyboxObjects2.length = 0;
gdjs._51Code.GDSkyboxObjects3.length = 0;
gdjs._51Code.GDPlayerObjects1.length = 0;
gdjs._51Code.GDPlayerObjects2.length = 0;
gdjs._51Code.GDPlayerObjects3.length = 0;
gdjs._51Code.GDControlsToggleObjects1.length = 0;
gdjs._51Code.GDControlsToggleObjects2.length = 0;
gdjs._51Code.GDControlsToggleObjects3.length = 0;
gdjs._51Code.GDAI_9595headObjects1.length = 0;
gdjs._51Code.GDAI_9595headObjects2.length = 0;
gdjs._51Code.GDAI_9595headObjects3.length = 0;
gdjs._51Code.GDbedObjects1.length = 0;
gdjs._51Code.GDbedObjects2.length = 0;
gdjs._51Code.GDbedObjects3.length = 0;
gdjs._51Code.GDinvisible_9595wallObjects1.length = 0;
gdjs._51Code.GDinvisible_9595wallObjects2.length = 0;
gdjs._51Code.GDinvisible_9595wallObjects3.length = 0;
gdjs._51Code.GDTVObjects1.length = 0;
gdjs._51Code.GDTVObjects2.length = 0;
gdjs._51Code.GDTVObjects3.length = 0;
gdjs._51Code.GDTV_9595ScreenObjects1.length = 0;
gdjs._51Code.GDTV_9595ScreenObjects2.length = 0;
gdjs._51Code.GDTV_9595ScreenObjects3.length = 0;
gdjs._51Code.GDtableObjects1.length = 0;
gdjs._51Code.GDtableObjects2.length = 0;
gdjs._51Code.GDtableObjects3.length = 0;
gdjs._51Code.GDtreeObjects1.length = 0;
gdjs._51Code.GDtreeObjects2.length = 0;
gdjs._51Code.GDtreeObjects3.length = 0;
gdjs._51Code.GDtable_95952Objects1.length = 0;
gdjs._51Code.GDtable_95952Objects2.length = 0;
gdjs._51Code.GDtable_95952Objects3.length = 0;
gdjs._51Code.GDDoughnutObjects1.length = 0;
gdjs._51Code.GDDoughnutObjects2.length = 0;
gdjs._51Code.GDDoughnutObjects3.length = 0;
gdjs._51Code.GDpicnic_9595setObjects1.length = 0;
gdjs._51Code.GDpicnic_9595setObjects2.length = 0;
gdjs._51Code.GDpicnic_9595setObjects3.length = 0;
gdjs._51Code.GD_9552293_9551109Objects1.length = 0;
gdjs._51Code.GD_9552293_9551109Objects2.length = 0;
gdjs._51Code.GD_9552293_9551109Objects3.length = 0;
gdjs._51Code.GDdeskObjects1.length = 0;
gdjs._51Code.GDdeskObjects2.length = 0;
gdjs._51Code.GDdeskObjects3.length = 0;
gdjs._51Code.GDNewTiledSpriteObjects1.length = 0;
gdjs._51Code.GDNewTiledSpriteObjects2.length = 0;
gdjs._51Code.GDNewTiledSpriteObjects3.length = 0;
gdjs._51Code.GDFadeblackObjects1.length = 0;
gdjs._51Code.GDFadeblackObjects2.length = 0;
gdjs._51Code.GDFadeblackObjects3.length = 0;
gdjs._51Code.GDMusic_9595managerObjects1.length = 0;
gdjs._51Code.GDMusic_9595managerObjects2.length = 0;
gdjs._51Code.GDMusic_9595managerObjects3.length = 0;
gdjs._51Code.GDFadeblack2Objects1.length = 0;
gdjs._51Code.GDFadeblack2Objects2.length = 0;
gdjs._51Code.GDFadeblack2Objects3.length = 0;
gdjs._51Code.GDFadeblack3Objects1.length = 0;
gdjs._51Code.GDFadeblack3Objects2.length = 0;
gdjs._51Code.GDFadeblack3Objects3.length = 0;
gdjs._51Code.GDFadeblack4Objects1.length = 0;
gdjs._51Code.GDFadeblack4Objects2.length = 0;
gdjs._51Code.GDFadeblack4Objects3.length = 0;
gdjs._51Code.GDFadeblack5Objects1.length = 0;
gdjs._51Code.GDFadeblack5Objects2.length = 0;
gdjs._51Code.GDFadeblack5Objects3.length = 0;

gdjs._51Code.eventsList11(runtimeScene);
gdjs._51Code.GDGroundObjects1.length = 0;
gdjs._51Code.GDGroundObjects2.length = 0;
gdjs._51Code.GDGroundObjects3.length = 0;
gdjs._51Code.GDObstacleObjects1.length = 0;
gdjs._51Code.GDObstacleObjects2.length = 0;
gdjs._51Code.GDObstacleObjects3.length = 0;
gdjs._51Code.GDPushableBoxObjects1.length = 0;
gdjs._51Code.GDPushableBoxObjects2.length = 0;
gdjs._51Code.GDPushableBoxObjects3.length = 0;
gdjs._51Code.GDSkyboxObjects1.length = 0;
gdjs._51Code.GDSkyboxObjects2.length = 0;
gdjs._51Code.GDSkyboxObjects3.length = 0;
gdjs._51Code.GDPlayerObjects1.length = 0;
gdjs._51Code.GDPlayerObjects2.length = 0;
gdjs._51Code.GDPlayerObjects3.length = 0;
gdjs._51Code.GDControlsToggleObjects1.length = 0;
gdjs._51Code.GDControlsToggleObjects2.length = 0;
gdjs._51Code.GDControlsToggleObjects3.length = 0;
gdjs._51Code.GDAI_9595headObjects1.length = 0;
gdjs._51Code.GDAI_9595headObjects2.length = 0;
gdjs._51Code.GDAI_9595headObjects3.length = 0;
gdjs._51Code.GDbedObjects1.length = 0;
gdjs._51Code.GDbedObjects2.length = 0;
gdjs._51Code.GDbedObjects3.length = 0;
gdjs._51Code.GDinvisible_9595wallObjects1.length = 0;
gdjs._51Code.GDinvisible_9595wallObjects2.length = 0;
gdjs._51Code.GDinvisible_9595wallObjects3.length = 0;
gdjs._51Code.GDTVObjects1.length = 0;
gdjs._51Code.GDTVObjects2.length = 0;
gdjs._51Code.GDTVObjects3.length = 0;
gdjs._51Code.GDTV_9595ScreenObjects1.length = 0;
gdjs._51Code.GDTV_9595ScreenObjects2.length = 0;
gdjs._51Code.GDTV_9595ScreenObjects3.length = 0;
gdjs._51Code.GDtableObjects1.length = 0;
gdjs._51Code.GDtableObjects2.length = 0;
gdjs._51Code.GDtableObjects3.length = 0;
gdjs._51Code.GDtreeObjects1.length = 0;
gdjs._51Code.GDtreeObjects2.length = 0;
gdjs._51Code.GDtreeObjects3.length = 0;
gdjs._51Code.GDtable_95952Objects1.length = 0;
gdjs._51Code.GDtable_95952Objects2.length = 0;
gdjs._51Code.GDtable_95952Objects3.length = 0;
gdjs._51Code.GDDoughnutObjects1.length = 0;
gdjs._51Code.GDDoughnutObjects2.length = 0;
gdjs._51Code.GDDoughnutObjects3.length = 0;
gdjs._51Code.GDpicnic_9595setObjects1.length = 0;
gdjs._51Code.GDpicnic_9595setObjects2.length = 0;
gdjs._51Code.GDpicnic_9595setObjects3.length = 0;
gdjs._51Code.GD_9552293_9551109Objects1.length = 0;
gdjs._51Code.GD_9552293_9551109Objects2.length = 0;
gdjs._51Code.GD_9552293_9551109Objects3.length = 0;
gdjs._51Code.GDdeskObjects1.length = 0;
gdjs._51Code.GDdeskObjects2.length = 0;
gdjs._51Code.GDdeskObjects3.length = 0;
gdjs._51Code.GDNewTiledSpriteObjects1.length = 0;
gdjs._51Code.GDNewTiledSpriteObjects2.length = 0;
gdjs._51Code.GDNewTiledSpriteObjects3.length = 0;
gdjs._51Code.GDFadeblackObjects1.length = 0;
gdjs._51Code.GDFadeblackObjects2.length = 0;
gdjs._51Code.GDFadeblackObjects3.length = 0;
gdjs._51Code.GDMusic_9595managerObjects1.length = 0;
gdjs._51Code.GDMusic_9595managerObjects2.length = 0;
gdjs._51Code.GDMusic_9595managerObjects3.length = 0;
gdjs._51Code.GDFadeblack2Objects1.length = 0;
gdjs._51Code.GDFadeblack2Objects2.length = 0;
gdjs._51Code.GDFadeblack2Objects3.length = 0;
gdjs._51Code.GDFadeblack3Objects1.length = 0;
gdjs._51Code.GDFadeblack3Objects2.length = 0;
gdjs._51Code.GDFadeblack3Objects3.length = 0;
gdjs._51Code.GDFadeblack4Objects1.length = 0;
gdjs._51Code.GDFadeblack4Objects2.length = 0;
gdjs._51Code.GDFadeblack4Objects3.length = 0;
gdjs._51Code.GDFadeblack5Objects1.length = 0;
gdjs._51Code.GDFadeblack5Objects2.length = 0;
gdjs._51Code.GDFadeblack5Objects3.length = 0;


return;

}

gdjs['_51Code'] = gdjs._51Code;
