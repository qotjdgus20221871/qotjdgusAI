gdjs.Game_32SceneCode = {};
gdjs.Game_32SceneCode.localVariables = [];
gdjs.Game_32SceneCode.idToCallbackMap = new Map();
gdjs.Game_32SceneCode.GDGroundObjects1= [];
gdjs.Game_32SceneCode.GDGroundObjects2= [];
gdjs.Game_32SceneCode.GDGroundObjects3= [];
gdjs.Game_32SceneCode.GDObstacleObjects1= [];
gdjs.Game_32SceneCode.GDObstacleObjects2= [];
gdjs.Game_32SceneCode.GDObstacleObjects3= [];
gdjs.Game_32SceneCode.GDPushableBoxObjects1= [];
gdjs.Game_32SceneCode.GDPushableBoxObjects2= [];
gdjs.Game_32SceneCode.GDPushableBoxObjects3= [];
gdjs.Game_32SceneCode.GDSkyboxObjects1= [];
gdjs.Game_32SceneCode.GDSkyboxObjects2= [];
gdjs.Game_32SceneCode.GDSkyboxObjects3= [];
gdjs.Game_32SceneCode.GDPlayerObjects1= [];
gdjs.Game_32SceneCode.GDPlayerObjects2= [];
gdjs.Game_32SceneCode.GDPlayerObjects3= [];
gdjs.Game_32SceneCode.GDControlsToggleObjects1= [];
gdjs.Game_32SceneCode.GDControlsToggleObjects2= [];
gdjs.Game_32SceneCode.GDControlsToggleObjects3= [];
gdjs.Game_32SceneCode.GDAI_9595headObjects1= [];
gdjs.Game_32SceneCode.GDAI_9595headObjects2= [];
gdjs.Game_32SceneCode.GDAI_9595headObjects3= [];
gdjs.Game_32SceneCode.GDbedObjects1= [];
gdjs.Game_32SceneCode.GDbedObjects2= [];
gdjs.Game_32SceneCode.GDbedObjects3= [];
gdjs.Game_32SceneCode.GDinvisible_9595wallObjects1= [];
gdjs.Game_32SceneCode.GDinvisible_9595wallObjects2= [];
gdjs.Game_32SceneCode.GDinvisible_9595wallObjects3= [];
gdjs.Game_32SceneCode.GDTVObjects1= [];
gdjs.Game_32SceneCode.GDTVObjects2= [];
gdjs.Game_32SceneCode.GDTVObjects3= [];
gdjs.Game_32SceneCode.GDTV_9595ScreenObjects1= [];
gdjs.Game_32SceneCode.GDTV_9595ScreenObjects2= [];
gdjs.Game_32SceneCode.GDTV_9595ScreenObjects3= [];
gdjs.Game_32SceneCode.GDtableObjects1= [];
gdjs.Game_32SceneCode.GDtableObjects2= [];
gdjs.Game_32SceneCode.GDtableObjects3= [];
gdjs.Game_32SceneCode.GDtreeObjects1= [];
gdjs.Game_32SceneCode.GDtreeObjects2= [];
gdjs.Game_32SceneCode.GDtreeObjects3= [];
gdjs.Game_32SceneCode.GDtable_95952Objects1= [];
gdjs.Game_32SceneCode.GDtable_95952Objects2= [];
gdjs.Game_32SceneCode.GDtable_95952Objects3= [];
gdjs.Game_32SceneCode.GDDoughnutObjects1= [];
gdjs.Game_32SceneCode.GDDoughnutObjects2= [];
gdjs.Game_32SceneCode.GDDoughnutObjects3= [];
gdjs.Game_32SceneCode.GDpicnic_9595setObjects1= [];
gdjs.Game_32SceneCode.GDpicnic_9595setObjects2= [];
gdjs.Game_32SceneCode.GDpicnic_9595setObjects3= [];
gdjs.Game_32SceneCode.GD_9552293_9551109Objects1= [];
gdjs.Game_32SceneCode.GD_9552293_9551109Objects2= [];
gdjs.Game_32SceneCode.GD_9552293_9551109Objects3= [];
gdjs.Game_32SceneCode.GDdeskObjects1= [];
gdjs.Game_32SceneCode.GDdeskObjects2= [];
gdjs.Game_32SceneCode.GDdeskObjects3= [];
gdjs.Game_32SceneCode.GDNewTiledSpriteObjects1= [];
gdjs.Game_32SceneCode.GDNewTiledSpriteObjects2= [];
gdjs.Game_32SceneCode.GDNewTiledSpriteObjects3= [];
gdjs.Game_32SceneCode.GDFadeblackObjects1= [];
gdjs.Game_32SceneCode.GDFadeblackObjects2= [];
gdjs.Game_32SceneCode.GDFadeblackObjects3= [];
gdjs.Game_32SceneCode.GDMusic_9595managerObjects1= [];
gdjs.Game_32SceneCode.GDMusic_9595managerObjects2= [];
gdjs.Game_32SceneCode.GDMusic_9595managerObjects3= [];
gdjs.Game_32SceneCode.GDFadeblack2Objects1= [];
gdjs.Game_32SceneCode.GDFadeblack2Objects2= [];
gdjs.Game_32SceneCode.GDFadeblack2Objects3= [];
gdjs.Game_32SceneCode.GDFadeblack3Objects1= [];
gdjs.Game_32SceneCode.GDFadeblack3Objects2= [];
gdjs.Game_32SceneCode.GDFadeblack3Objects3= [];
gdjs.Game_32SceneCode.GDFadeblack4Objects1= [];
gdjs.Game_32SceneCode.GDFadeblack4Objects2= [];
gdjs.Game_32SceneCode.GDFadeblack4Objects3= [];
gdjs.Game_32SceneCode.GDFadeblack5Objects1= [];
gdjs.Game_32SceneCode.GDFadeblack5Objects2= [];
gdjs.Game_32SceneCode.GDFadeblack5Objects3= [];


gdjs.Game_32SceneCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
{/* Unknown object - skipped. */}
{/* Unknown object - skipped. */}
{/* Unknown object - skipped. */}
}

}


};gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects1});
gdjs.Game_32SceneCode.eventsList1 = function(runtimeScene) {

{



}


{

gdjs.copyArray(gdjs.Game_32SceneCode.GDControlsToggleObjects1, gdjs.Game_32SceneCode.GDControlsToggleObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDControlsToggleObjects2.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDControlsToggleObjects2[i].IsChecked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDControlsToggleObjects2[k] = gdjs.Game_32SceneCode.GDControlsToggleObjects2[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDControlsToggleObjects2.length = k;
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

/* Reuse gdjs.Game_32SceneCode.GDControlsToggleObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDControlsToggleObjects1.length;i<l;++i) {
    if ( !(gdjs.Game_32SceneCode.GDControlsToggleObjects1[i].IsChecked(null)) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDControlsToggleObjects1[k] = gdjs.Game_32SceneCode.GDControlsToggleObjects1[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDControlsToggleObjects1.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("Keyboard");
}
{/* Unknown object - skipped. */}
{/* Unknown object - skipped. */}
}

}


};gdjs.Game_32SceneCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("ControlsToggle"), gdjs.Game_32SceneCode.GDControlsToggleObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDControlsToggleObjects1.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDControlsToggleObjects1[i].HasJustBeenToggled(null) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDControlsToggleObjects1[k] = gdjs.Game_32SceneCode.GDControlsToggleObjects1[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDControlsToggleObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Game_32SceneCode.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDControlsToggleObjects1Objects = Hashtable.newFrom({"ControlsToggle": gdjs.Game_32SceneCode.GDControlsToggleObjects1});
gdjs.Game_32SceneCode.eventsList3 = function(runtimeScene) {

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


};gdjs.Game_32SceneCode.eventsList4 = function(runtimeScene) {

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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(15211596);
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Game_32SceneCode.eventsList3(runtimeScene);} //End of subevents
}

}


};gdjs.Game_32SceneCode.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("ControlsToggle"), gdjs.Game_32SceneCode.GDControlsToggleObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Touch");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDControlsToggleObjects1Objects, runtimeScene, true, true);
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Game_32SceneCode.eventsList4(runtimeScene);} //End of subevents
}

}


};gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDControlsToggleObjects1Objects = Hashtable.newFrom({"ControlsToggle": gdjs.Game_32SceneCode.GDControlsToggleObjects1});
gdjs.Game_32SceneCode.eventsList6 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("ControlsToggle"), gdjs.Game_32SceneCode.GDControlsToggleObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Keyboard");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDControlsToggleObjects1Objects, runtimeScene, true, true);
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


};gdjs.Game_32SceneCode.asyncCallback15217236 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Game_32SceneCode.localVariables);
gdjs.copyArray(runtimeScene.getObjects("Fadeblack5"), gdjs.Game_32SceneCode.GDFadeblack5Objects2);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDFadeblack5Objects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDFadeblack5Objects2[i].getBehavior("Opacity").setOpacity(gdjs.Game_32SceneCode.GDFadeblack5Objects2[i].getBehavior("Opacity").getOpacity() - (255 / (6000 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene))));
}
}
gdjs.Game_32SceneCode.localVariables.length = 0;
}
gdjs.Game_32SceneCode.idToCallbackMap.set(15217236, gdjs.Game_32SceneCode.asyncCallback15217236);
gdjs.Game_32SceneCode.eventsList7 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Game_32SceneCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Game_32SceneCode.asyncCallback15217236(runtimeScene, asyncObjectsList)), 15217236, asyncObjectsList);
}
}

}


};gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDinvisible_95959595wallObjects1Objects = Hashtable.newFrom({"invisible_wall": gdjs.Game_32SceneCode.GDinvisible_9595wallObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDinvisible_95959595wallObjects1Objects = Hashtable.newFrom({"invisible_wall": gdjs.Game_32SceneCode.GDinvisible_9595wallObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDTVObjects1Objects = Hashtable.newFrom({"TV": gdjs.Game_32SceneCode.GDTVObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDTVObjects1Objects = Hashtable.newFrom({"TV": gdjs.Game_32SceneCode.GDTVObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDAI_95959595headObjects1Objects = Hashtable.newFrom({"AI_head": gdjs.Game_32SceneCode.GDAI_9595headObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDAI_95959595headObjects1Objects = Hashtable.newFrom({"AI_head": gdjs.Game_32SceneCode.GDAI_9595headObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDDoughnutObjects1Objects = Hashtable.newFrom({"Doughnut": gdjs.Game_32SceneCode.GDDoughnutObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDDoughnutObjects1Objects = Hashtable.newFrom({"Doughnut": gdjs.Game_32SceneCode.GDDoughnutObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDDoughnutObjects1Objects = Hashtable.newFrom({"Doughnut": gdjs.Game_32SceneCode.GDDoughnutObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDAI_95959595headObjects1Objects = Hashtable.newFrom({"AI_head": gdjs.Game_32SceneCode.GDAI_9595headObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDtableObjects1Objects = Hashtable.newFrom({"table": gdjs.Game_32SceneCode.GDtableObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDdeskObjects1Objects = Hashtable.newFrom({"desk": gdjs.Game_32SceneCode.GDdeskObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDpicnic_95959595setObjects1Objects = Hashtable.newFrom({"picnic_set": gdjs.Game_32SceneCode.GDpicnic_9595setObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GD_95959552293_95959551109Objects1Objects = Hashtable.newFrom({"책장": gdjs.Game_32SceneCode.GD_9552293_9551109Objects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDbedObjects1Objects = Hashtable.newFrom({"bed": gdjs.Game_32SceneCode.GDbedObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDbedObjects1Objects = Hashtable.newFrom({"bed": gdjs.Game_32SceneCode.GDbedObjects1});
gdjs.Game_32SceneCode.asyncCallback15244588 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Game_32SceneCode.localVariables);
gdjs.Game_32SceneCode.localVariables.length = 0;
}
gdjs.Game_32SceneCode.idToCallbackMap.set(15244588, gdjs.Game_32SceneCode.asyncCallback15244588);
gdjs.Game_32SceneCode.eventsList8 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Game_32SceneCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(4), (runtimeScene) => (gdjs.Game_32SceneCode.asyncCallback15244588(runtimeScene, asyncObjectsList)), 15244588, asyncObjectsList);
}
}

}


};gdjs.Game_32SceneCode.eventsList9 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects1[i].hide();
}
}

{ //Subevents
gdjs.Game_32SceneCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
{gdjs.evtsExt__FirstPersonCamera__LookFromObjectEyes.func(runtimeScene, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects, "", null);
}
{gdjs.scene3d.camera.setCameraZ(runtimeScene, gdjs.scene3d.camera.getCameraZ(runtimeScene, "", 0) + (64), "", 0);
}
}

}


{


gdjs.Game_32SceneCode.eventsList2(runtimeScene);
}


{


gdjs.Game_32SceneCode.eventsList5(runtimeScene);
}


{


gdjs.Game_32SceneCode.eventsList6(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Fadeblack5"), gdjs.Game_32SceneCode.GDFadeblack5Objects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDFadeblack5Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDFadeblack5Objects1[i].getBehavior("Opacity").setOpacity(255);
}
}
}

}


{


let isConditionTrue_0 = false;
{

{ //Subevents
gdjs.Game_32SceneCode.eventsList7(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Human? AI BGM2.mp3", false, 25, 1);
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
gdjs.copyArray(runtimeScene.getObjects("invisible_wall"), gdjs.Game_32SceneCode.GDinvisible_9595wallObjects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDinvisible_9595wallObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDinvisible_9595wallObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("invisible_wall"), gdjs.Game_32SceneCode.GDinvisible_9595wallObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDinvisible_95959595wallObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDPlayerObjects1 */
/* Reuse gdjs.Game_32SceneCode.GDinvisible_9595wallObjects1 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDinvisible_95959595wallObjects1Objects, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("TV"), gdjs.Game_32SceneCode.GDTVObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDTVObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDPlayerObjects1 */
/* Reuse gdjs.Game_32SceneCode.GDTVObjects1 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDTVObjects1Objects, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("AI_head"), gdjs.Game_32SceneCode.GDAI_9595headObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDAI_95959595headObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDAI_9595headObjects1 */
/* Reuse gdjs.Game_32SceneCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDAI_95959595headObjects1Objects, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TV_Screen"), gdjs.Game_32SceneCode.GDTV_9595ScreenObjects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDTV_9595ScreenObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDTV_9595ScreenObjects1[i].setZOrder(1000);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("AI_head"), gdjs.Game_32SceneCode.GDAI_9595headObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDAI_9595headObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDAI_9595headObjects1[i].getBehavior("Object3D").turnAroundZ(gdjs.evtTools.common.angleBetweenPositions((gdjs.Game_32SceneCode.GDAI_9595headObjects1[i].getX()), (gdjs.Game_32SceneCode.GDAI_9595headObjects1[i].getY()), (( gdjs.Game_32SceneCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDPlayerObjects1[0].getX()), (( gdjs.Game_32SceneCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDPlayerObjects1[0].getY())) - (gdjs.Game_32SceneCode.GDAI_9595headObjects1[i].getAngle()) - 90);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("AI_head"), gdjs.Game_32SceneCode.GDAI_9595headObjects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDAI_9595headObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDAI_9595headObjects1[i].getBehavior("Object3D").setZ((gdjs.Game_32SceneCode.GDAI_9595headObjects1[i].getZ()) + Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 2) * 0.3);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Obstacle"), gdjs.Game_32SceneCode.GDObstacleObjects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDObstacleObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDObstacleObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Doughnut"), gdjs.Game_32SceneCode.GDDoughnutObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDDoughnutObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "eat-323883.mp3", false, 50, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Doughnut"), gdjs.Game_32SceneCode.GDDoughnutObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDDoughnutObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Eating. The act of putting food into the mouth.(AI ver2).mp3", false, 65, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Doughnut"), gdjs.Game_32SceneCode.GDDoughnutObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDDoughnutObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDDoughnutObjects1 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDDoughnutObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDDoughnutObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Hi, Human (AI ver2).mp3", false, 65, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("AI_head"), gdjs.Game_32SceneCode.GDAI_9595headObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDAI_95959595headObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(15230324);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Collision detected. Please back off immediately.(AI ver).mp3", false, 65, 1);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("table"), gdjs.Game_32SceneCode.GDtableObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDtableObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(15232556);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "watch TV(AI ver).mp3", false, 65, 1);
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("desk"), gdjs.Game_32SceneCode.GDdeskObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDdeskObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(15234772);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Studying, gazing at books to gain knowledge(AI ver).mp3", false, 65, 1);
}
{runtimeScene.getGame().getVariables().getFromIndex(4).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("picnic_set"), gdjs.Game_32SceneCode.GDpicnic_9595setObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDpicnic_95959595setObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(5).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(15237212);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Rest. A person sits under a tree and spends time quietly(AI ver).mp3", false, 65, 1);
}
{runtimeScene.getGame().getVariables().getFromIndex(5).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("책장"), gdjs.Game_32SceneCode.GD_9552293_9551109Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GD_95959552293_95959551109Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(15239588);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Pick a book. Stare at the book in front of you(AI ver).mp3", false, 65, 1);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("bed"), gdjs.Game_32SceneCode.GDbedObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDbedObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(15242028);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Sleeping. A person closes their eyes in one place and remains motionless for a long period of time (AI ver).mp3", false, 65, 1);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Fadeblack"), gdjs.Game_32SceneCode.GDFadeblackObjects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDFadeblackObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDFadeblackObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("bed"), gdjs.Game_32SceneCode.GDbedObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDbedObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Fadeblack"), gdjs.Game_32SceneCode.GDFadeblackObjects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDFadeblackObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDFadeblackObjects1[i].getBehavior("Opacity").setOpacity(gdjs.Game_32SceneCode.GDFadeblackObjects1[i].getBehavior("Opacity").getOpacity() + (255 / (30000 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene))));
}
}

{ //Subevents
gdjs.Game_32SceneCode.eventsList8(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Fadeblack"), gdjs.Game_32SceneCode.GDFadeblackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDFadeblackObjects1.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDFadeblackObjects1[i].getBehavior("Opacity").getOpacity() == 255 ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDFadeblackObjects1[k] = gdjs.Game_32SceneCode.GDFadeblackObjects1[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDFadeblackObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(15245564);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game Scene2", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Game_32SceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Game_32SceneCode.GDGroundObjects1.length = 0;
gdjs.Game_32SceneCode.GDGroundObjects2.length = 0;
gdjs.Game_32SceneCode.GDGroundObjects3.length = 0;
gdjs.Game_32SceneCode.GDObstacleObjects1.length = 0;
gdjs.Game_32SceneCode.GDObstacleObjects2.length = 0;
gdjs.Game_32SceneCode.GDObstacleObjects3.length = 0;
gdjs.Game_32SceneCode.GDPushableBoxObjects1.length = 0;
gdjs.Game_32SceneCode.GDPushableBoxObjects2.length = 0;
gdjs.Game_32SceneCode.GDPushableBoxObjects3.length = 0;
gdjs.Game_32SceneCode.GDSkyboxObjects1.length = 0;
gdjs.Game_32SceneCode.GDSkyboxObjects2.length = 0;
gdjs.Game_32SceneCode.GDSkyboxObjects3.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects1.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects2.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects3.length = 0;
gdjs.Game_32SceneCode.GDControlsToggleObjects1.length = 0;
gdjs.Game_32SceneCode.GDControlsToggleObjects2.length = 0;
gdjs.Game_32SceneCode.GDControlsToggleObjects3.length = 0;
gdjs.Game_32SceneCode.GDAI_9595headObjects1.length = 0;
gdjs.Game_32SceneCode.GDAI_9595headObjects2.length = 0;
gdjs.Game_32SceneCode.GDAI_9595headObjects3.length = 0;
gdjs.Game_32SceneCode.GDbedObjects1.length = 0;
gdjs.Game_32SceneCode.GDbedObjects2.length = 0;
gdjs.Game_32SceneCode.GDbedObjects3.length = 0;
gdjs.Game_32SceneCode.GDinvisible_9595wallObjects1.length = 0;
gdjs.Game_32SceneCode.GDinvisible_9595wallObjects2.length = 0;
gdjs.Game_32SceneCode.GDinvisible_9595wallObjects3.length = 0;
gdjs.Game_32SceneCode.GDTVObjects1.length = 0;
gdjs.Game_32SceneCode.GDTVObjects2.length = 0;
gdjs.Game_32SceneCode.GDTVObjects3.length = 0;
gdjs.Game_32SceneCode.GDTV_9595ScreenObjects1.length = 0;
gdjs.Game_32SceneCode.GDTV_9595ScreenObjects2.length = 0;
gdjs.Game_32SceneCode.GDTV_9595ScreenObjects3.length = 0;
gdjs.Game_32SceneCode.GDtableObjects1.length = 0;
gdjs.Game_32SceneCode.GDtableObjects2.length = 0;
gdjs.Game_32SceneCode.GDtableObjects3.length = 0;
gdjs.Game_32SceneCode.GDtreeObjects1.length = 0;
gdjs.Game_32SceneCode.GDtreeObjects2.length = 0;
gdjs.Game_32SceneCode.GDtreeObjects3.length = 0;
gdjs.Game_32SceneCode.GDtable_95952Objects1.length = 0;
gdjs.Game_32SceneCode.GDtable_95952Objects2.length = 0;
gdjs.Game_32SceneCode.GDtable_95952Objects3.length = 0;
gdjs.Game_32SceneCode.GDDoughnutObjects1.length = 0;
gdjs.Game_32SceneCode.GDDoughnutObjects2.length = 0;
gdjs.Game_32SceneCode.GDDoughnutObjects3.length = 0;
gdjs.Game_32SceneCode.GDpicnic_9595setObjects1.length = 0;
gdjs.Game_32SceneCode.GDpicnic_9595setObjects2.length = 0;
gdjs.Game_32SceneCode.GDpicnic_9595setObjects3.length = 0;
gdjs.Game_32SceneCode.GD_9552293_9551109Objects1.length = 0;
gdjs.Game_32SceneCode.GD_9552293_9551109Objects2.length = 0;
gdjs.Game_32SceneCode.GD_9552293_9551109Objects3.length = 0;
gdjs.Game_32SceneCode.GDdeskObjects1.length = 0;
gdjs.Game_32SceneCode.GDdeskObjects2.length = 0;
gdjs.Game_32SceneCode.GDdeskObjects3.length = 0;
gdjs.Game_32SceneCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.Game_32SceneCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.Game_32SceneCode.GDNewTiledSpriteObjects3.length = 0;
gdjs.Game_32SceneCode.GDFadeblackObjects1.length = 0;
gdjs.Game_32SceneCode.GDFadeblackObjects2.length = 0;
gdjs.Game_32SceneCode.GDFadeblackObjects3.length = 0;
gdjs.Game_32SceneCode.GDMusic_9595managerObjects1.length = 0;
gdjs.Game_32SceneCode.GDMusic_9595managerObjects2.length = 0;
gdjs.Game_32SceneCode.GDMusic_9595managerObjects3.length = 0;
gdjs.Game_32SceneCode.GDFadeblack2Objects1.length = 0;
gdjs.Game_32SceneCode.GDFadeblack2Objects2.length = 0;
gdjs.Game_32SceneCode.GDFadeblack2Objects3.length = 0;
gdjs.Game_32SceneCode.GDFadeblack3Objects1.length = 0;
gdjs.Game_32SceneCode.GDFadeblack3Objects2.length = 0;
gdjs.Game_32SceneCode.GDFadeblack3Objects3.length = 0;
gdjs.Game_32SceneCode.GDFadeblack4Objects1.length = 0;
gdjs.Game_32SceneCode.GDFadeblack4Objects2.length = 0;
gdjs.Game_32SceneCode.GDFadeblack4Objects3.length = 0;
gdjs.Game_32SceneCode.GDFadeblack5Objects1.length = 0;
gdjs.Game_32SceneCode.GDFadeblack5Objects2.length = 0;
gdjs.Game_32SceneCode.GDFadeblack5Objects3.length = 0;

gdjs.Game_32SceneCode.eventsList9(runtimeScene);
gdjs.Game_32SceneCode.GDGroundObjects1.length = 0;
gdjs.Game_32SceneCode.GDGroundObjects2.length = 0;
gdjs.Game_32SceneCode.GDGroundObjects3.length = 0;
gdjs.Game_32SceneCode.GDObstacleObjects1.length = 0;
gdjs.Game_32SceneCode.GDObstacleObjects2.length = 0;
gdjs.Game_32SceneCode.GDObstacleObjects3.length = 0;
gdjs.Game_32SceneCode.GDPushableBoxObjects1.length = 0;
gdjs.Game_32SceneCode.GDPushableBoxObjects2.length = 0;
gdjs.Game_32SceneCode.GDPushableBoxObjects3.length = 0;
gdjs.Game_32SceneCode.GDSkyboxObjects1.length = 0;
gdjs.Game_32SceneCode.GDSkyboxObjects2.length = 0;
gdjs.Game_32SceneCode.GDSkyboxObjects3.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects1.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects2.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects3.length = 0;
gdjs.Game_32SceneCode.GDControlsToggleObjects1.length = 0;
gdjs.Game_32SceneCode.GDControlsToggleObjects2.length = 0;
gdjs.Game_32SceneCode.GDControlsToggleObjects3.length = 0;
gdjs.Game_32SceneCode.GDAI_9595headObjects1.length = 0;
gdjs.Game_32SceneCode.GDAI_9595headObjects2.length = 0;
gdjs.Game_32SceneCode.GDAI_9595headObjects3.length = 0;
gdjs.Game_32SceneCode.GDbedObjects1.length = 0;
gdjs.Game_32SceneCode.GDbedObjects2.length = 0;
gdjs.Game_32SceneCode.GDbedObjects3.length = 0;
gdjs.Game_32SceneCode.GDinvisible_9595wallObjects1.length = 0;
gdjs.Game_32SceneCode.GDinvisible_9595wallObjects2.length = 0;
gdjs.Game_32SceneCode.GDinvisible_9595wallObjects3.length = 0;
gdjs.Game_32SceneCode.GDTVObjects1.length = 0;
gdjs.Game_32SceneCode.GDTVObjects2.length = 0;
gdjs.Game_32SceneCode.GDTVObjects3.length = 0;
gdjs.Game_32SceneCode.GDTV_9595ScreenObjects1.length = 0;
gdjs.Game_32SceneCode.GDTV_9595ScreenObjects2.length = 0;
gdjs.Game_32SceneCode.GDTV_9595ScreenObjects3.length = 0;
gdjs.Game_32SceneCode.GDtableObjects1.length = 0;
gdjs.Game_32SceneCode.GDtableObjects2.length = 0;
gdjs.Game_32SceneCode.GDtableObjects3.length = 0;
gdjs.Game_32SceneCode.GDtreeObjects1.length = 0;
gdjs.Game_32SceneCode.GDtreeObjects2.length = 0;
gdjs.Game_32SceneCode.GDtreeObjects3.length = 0;
gdjs.Game_32SceneCode.GDtable_95952Objects1.length = 0;
gdjs.Game_32SceneCode.GDtable_95952Objects2.length = 0;
gdjs.Game_32SceneCode.GDtable_95952Objects3.length = 0;
gdjs.Game_32SceneCode.GDDoughnutObjects1.length = 0;
gdjs.Game_32SceneCode.GDDoughnutObjects2.length = 0;
gdjs.Game_32SceneCode.GDDoughnutObjects3.length = 0;
gdjs.Game_32SceneCode.GDpicnic_9595setObjects1.length = 0;
gdjs.Game_32SceneCode.GDpicnic_9595setObjects2.length = 0;
gdjs.Game_32SceneCode.GDpicnic_9595setObjects3.length = 0;
gdjs.Game_32SceneCode.GD_9552293_9551109Objects1.length = 0;
gdjs.Game_32SceneCode.GD_9552293_9551109Objects2.length = 0;
gdjs.Game_32SceneCode.GD_9552293_9551109Objects3.length = 0;
gdjs.Game_32SceneCode.GDdeskObjects1.length = 0;
gdjs.Game_32SceneCode.GDdeskObjects2.length = 0;
gdjs.Game_32SceneCode.GDdeskObjects3.length = 0;
gdjs.Game_32SceneCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.Game_32SceneCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.Game_32SceneCode.GDNewTiledSpriteObjects3.length = 0;
gdjs.Game_32SceneCode.GDFadeblackObjects1.length = 0;
gdjs.Game_32SceneCode.GDFadeblackObjects2.length = 0;
gdjs.Game_32SceneCode.GDFadeblackObjects3.length = 0;
gdjs.Game_32SceneCode.GDMusic_9595managerObjects1.length = 0;
gdjs.Game_32SceneCode.GDMusic_9595managerObjects2.length = 0;
gdjs.Game_32SceneCode.GDMusic_9595managerObjects3.length = 0;
gdjs.Game_32SceneCode.GDFadeblack2Objects1.length = 0;
gdjs.Game_32SceneCode.GDFadeblack2Objects2.length = 0;
gdjs.Game_32SceneCode.GDFadeblack2Objects3.length = 0;
gdjs.Game_32SceneCode.GDFadeblack3Objects1.length = 0;
gdjs.Game_32SceneCode.GDFadeblack3Objects2.length = 0;
gdjs.Game_32SceneCode.GDFadeblack3Objects3.length = 0;
gdjs.Game_32SceneCode.GDFadeblack4Objects1.length = 0;
gdjs.Game_32SceneCode.GDFadeblack4Objects2.length = 0;
gdjs.Game_32SceneCode.GDFadeblack4Objects3.length = 0;
gdjs.Game_32SceneCode.GDFadeblack5Objects1.length = 0;
gdjs.Game_32SceneCode.GDFadeblack5Objects2.length = 0;
gdjs.Game_32SceneCode.GDFadeblack5Objects3.length = 0;


return;

}

gdjs['Game_32SceneCode'] = gdjs.Game_32SceneCode;
