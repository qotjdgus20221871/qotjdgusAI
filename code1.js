gdjs.Game_32Scene2Code = {};
gdjs.Game_32Scene2Code.localVariables = [];
gdjs.Game_32Scene2Code.idToCallbackMap = new Map();
gdjs.Game_32Scene2Code.GDGroundObjects1= [];
gdjs.Game_32Scene2Code.GDGroundObjects2= [];
gdjs.Game_32Scene2Code.GDGroundObjects3= [];
gdjs.Game_32Scene2Code.GDObstacleObjects1= [];
gdjs.Game_32Scene2Code.GDObstacleObjects2= [];
gdjs.Game_32Scene2Code.GDObstacleObjects3= [];
gdjs.Game_32Scene2Code.GDPushableBoxObjects1= [];
gdjs.Game_32Scene2Code.GDPushableBoxObjects2= [];
gdjs.Game_32Scene2Code.GDPushableBoxObjects3= [];
gdjs.Game_32Scene2Code.GDSkyboxObjects1= [];
gdjs.Game_32Scene2Code.GDSkyboxObjects2= [];
gdjs.Game_32Scene2Code.GDSkyboxObjects3= [];
gdjs.Game_32Scene2Code.GDPlayerObjects1= [];
gdjs.Game_32Scene2Code.GDPlayerObjects2= [];
gdjs.Game_32Scene2Code.GDPlayerObjects3= [];
gdjs.Game_32Scene2Code.GDControlsToggleObjects1= [];
gdjs.Game_32Scene2Code.GDControlsToggleObjects2= [];
gdjs.Game_32Scene2Code.GDControlsToggleObjects3= [];
gdjs.Game_32Scene2Code.GDAI_9595headObjects1= [];
gdjs.Game_32Scene2Code.GDAI_9595headObjects2= [];
gdjs.Game_32Scene2Code.GDAI_9595headObjects3= [];
gdjs.Game_32Scene2Code.GDbedObjects1= [];
gdjs.Game_32Scene2Code.GDbedObjects2= [];
gdjs.Game_32Scene2Code.GDbedObjects3= [];
gdjs.Game_32Scene2Code.GDinvisible_9595wallObjects1= [];
gdjs.Game_32Scene2Code.GDinvisible_9595wallObjects2= [];
gdjs.Game_32Scene2Code.GDinvisible_9595wallObjects3= [];
gdjs.Game_32Scene2Code.GDTVObjects1= [];
gdjs.Game_32Scene2Code.GDTVObjects2= [];
gdjs.Game_32Scene2Code.GDTVObjects3= [];
gdjs.Game_32Scene2Code.GDTV_9595ScreenObjects1= [];
gdjs.Game_32Scene2Code.GDTV_9595ScreenObjects2= [];
gdjs.Game_32Scene2Code.GDTV_9595ScreenObjects3= [];
gdjs.Game_32Scene2Code.GDtableObjects1= [];
gdjs.Game_32Scene2Code.GDtableObjects2= [];
gdjs.Game_32Scene2Code.GDtableObjects3= [];
gdjs.Game_32Scene2Code.GDtreeObjects1= [];
gdjs.Game_32Scene2Code.GDtreeObjects2= [];
gdjs.Game_32Scene2Code.GDtreeObjects3= [];
gdjs.Game_32Scene2Code.GDtable_95952Objects1= [];
gdjs.Game_32Scene2Code.GDtable_95952Objects2= [];
gdjs.Game_32Scene2Code.GDtable_95952Objects3= [];
gdjs.Game_32Scene2Code.GDchickenObjects1= [];
gdjs.Game_32Scene2Code.GDchickenObjects2= [];
gdjs.Game_32Scene2Code.GDchickenObjects3= [];
gdjs.Game_32Scene2Code.GDpicnic_9595setObjects1= [];
gdjs.Game_32Scene2Code.GDpicnic_9595setObjects2= [];
gdjs.Game_32Scene2Code.GDpicnic_9595setObjects3= [];
gdjs.Game_32Scene2Code.GD_9552293_9551109Objects1= [];
gdjs.Game_32Scene2Code.GD_9552293_9551109Objects2= [];
gdjs.Game_32Scene2Code.GD_9552293_9551109Objects3= [];
gdjs.Game_32Scene2Code.GDdeskObjects1= [];
gdjs.Game_32Scene2Code.GDdeskObjects2= [];
gdjs.Game_32Scene2Code.GDdeskObjects3= [];
gdjs.Game_32Scene2Code.GDNewTiledSpriteObjects1= [];
gdjs.Game_32Scene2Code.GDNewTiledSpriteObjects2= [];
gdjs.Game_32Scene2Code.GDNewTiledSpriteObjects3= [];
gdjs.Game_32Scene2Code.GDFadeblackObjects1= [];
gdjs.Game_32Scene2Code.GDFadeblackObjects2= [];
gdjs.Game_32Scene2Code.GDFadeblackObjects3= [];
gdjs.Game_32Scene2Code.GDMusic_9595managerObjects1= [];
gdjs.Game_32Scene2Code.GDMusic_9595managerObjects2= [];
gdjs.Game_32Scene2Code.GDMusic_9595managerObjects3= [];
gdjs.Game_32Scene2Code.GDFadeblack2Objects1= [];
gdjs.Game_32Scene2Code.GDFadeblack2Objects2= [];
gdjs.Game_32Scene2Code.GDFadeblack2Objects3= [];
gdjs.Game_32Scene2Code.GDFadeblack3Objects1= [];
gdjs.Game_32Scene2Code.GDFadeblack3Objects2= [];
gdjs.Game_32Scene2Code.GDFadeblack3Objects3= [];
gdjs.Game_32Scene2Code.GDFadeblack4Objects1= [];
gdjs.Game_32Scene2Code.GDFadeblack4Objects2= [];
gdjs.Game_32Scene2Code.GDFadeblack4Objects3= [];
gdjs.Game_32Scene2Code.GDFadeblack5Objects1= [];
gdjs.Game_32Scene2Code.GDFadeblack5Objects2= [];
gdjs.Game_32Scene2Code.GDFadeblack5Objects3= [];


gdjs.Game_32Scene2Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
{/* Unknown object - skipped. */}
{/* Unknown object - skipped. */}
{/* Unknown object - skipped. */}
}

}


};gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32Scene2Code.GDPlayerObjects1});
gdjs.Game_32Scene2Code.eventsList1 = function(runtimeScene) {

{



}


{

gdjs.copyArray(gdjs.Game_32Scene2Code.GDControlsToggleObjects1, gdjs.Game_32Scene2Code.GDControlsToggleObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32Scene2Code.GDControlsToggleObjects2.length;i<l;++i) {
    if ( gdjs.Game_32Scene2Code.GDControlsToggleObjects2[i].IsChecked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32Scene2Code.GDControlsToggleObjects2[k] = gdjs.Game_32Scene2Code.GDControlsToggleObjects2[i];
        ++k;
    }
}
gdjs.Game_32Scene2Code.GDControlsToggleObjects2.length = k;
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

/* Reuse gdjs.Game_32Scene2Code.GDControlsToggleObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32Scene2Code.GDControlsToggleObjects1.length;i<l;++i) {
    if ( !(gdjs.Game_32Scene2Code.GDControlsToggleObjects1[i].IsChecked(null)) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32Scene2Code.GDControlsToggleObjects1[k] = gdjs.Game_32Scene2Code.GDControlsToggleObjects1[i];
        ++k;
    }
}
gdjs.Game_32Scene2Code.GDControlsToggleObjects1.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("Keyboard");
}
{/* Unknown object - skipped. */}
{/* Unknown object - skipped. */}
}

}


};gdjs.Game_32Scene2Code.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("ControlsToggle"), gdjs.Game_32Scene2Code.GDControlsToggleObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32Scene2Code.GDControlsToggleObjects1.length;i<l;++i) {
    if ( gdjs.Game_32Scene2Code.GDControlsToggleObjects1[i].HasJustBeenToggled(null) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32Scene2Code.GDControlsToggleObjects1[k] = gdjs.Game_32Scene2Code.GDControlsToggleObjects1[i];
        ++k;
    }
}
gdjs.Game_32Scene2Code.GDControlsToggleObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Game_32Scene2Code.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDControlsToggleObjects1Objects = Hashtable.newFrom({"ControlsToggle": gdjs.Game_32Scene2Code.GDControlsToggleObjects1});
gdjs.Game_32Scene2Code.eventsList3 = function(runtimeScene) {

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


};gdjs.Game_32Scene2Code.eventsList4 = function(runtimeScene) {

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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(15381364);
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Game_32Scene2Code.eventsList3(runtimeScene);} //End of subevents
}

}


};gdjs.Game_32Scene2Code.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("ControlsToggle"), gdjs.Game_32Scene2Code.GDControlsToggleObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Touch");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDControlsToggleObjects1Objects, runtimeScene, true, true);
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Game_32Scene2Code.eventsList4(runtimeScene);} //End of subevents
}

}


};gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDControlsToggleObjects1Objects = Hashtable.newFrom({"ControlsToggle": gdjs.Game_32Scene2Code.GDControlsToggleObjects1});
gdjs.Game_32Scene2Code.eventsList6 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("ControlsToggle"), gdjs.Game_32Scene2Code.GDControlsToggleObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Keyboard");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDControlsToggleObjects1Objects, runtimeScene, true, true);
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


};gdjs.Game_32Scene2Code.asyncCallback15387852 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Game_32Scene2Code.localVariables);
gdjs.copyArray(runtimeScene.getObjects("Fadeblack"), gdjs.Game_32Scene2Code.GDFadeblackObjects2);
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDFadeblackObjects2.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDFadeblackObjects2[i].getBehavior("Opacity").setOpacity(gdjs.Game_32Scene2Code.GDFadeblackObjects2[i].getBehavior("Opacity").getOpacity() - (255 / (6000 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene))));
}
}
gdjs.Game_32Scene2Code.localVariables.length = 0;
}
gdjs.Game_32Scene2Code.idToCallbackMap.set(15387852, gdjs.Game_32Scene2Code.asyncCallback15387852);
gdjs.Game_32Scene2Code.eventsList7 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Game_32Scene2Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Game_32Scene2Code.asyncCallback15387852(runtimeScene, asyncObjectsList)), 15387852, asyncObjectsList);
}
}

}


};gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32Scene2Code.GDPlayerObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDinvisible_95959595wallObjects1Objects = Hashtable.newFrom({"invisible_wall": gdjs.Game_32Scene2Code.GDinvisible_9595wallObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDinvisible_95959595wallObjects1Objects = Hashtable.newFrom({"invisible_wall": gdjs.Game_32Scene2Code.GDinvisible_9595wallObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32Scene2Code.GDPlayerObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDTVObjects1Objects = Hashtable.newFrom({"TV": gdjs.Game_32Scene2Code.GDTVObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDTVObjects1Objects = Hashtable.newFrom({"TV": gdjs.Game_32Scene2Code.GDTVObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32Scene2Code.GDPlayerObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDAI_95959595headObjects1Objects = Hashtable.newFrom({"AI_head": gdjs.Game_32Scene2Code.GDAI_9595headObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDAI_95959595headObjects1Objects = Hashtable.newFrom({"AI_head": gdjs.Game_32Scene2Code.GDAI_9595headObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32Scene2Code.GDPlayerObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDchickenObjects1Objects = Hashtable.newFrom({"chicken": gdjs.Game_32Scene2Code.GDchickenObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32Scene2Code.GDPlayerObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDchickenObjects1Objects = Hashtable.newFrom({"chicken": gdjs.Game_32Scene2Code.GDchickenObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32Scene2Code.GDPlayerObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDchickenObjects1Objects = Hashtable.newFrom({"chicken": gdjs.Game_32Scene2Code.GDchickenObjects1});
gdjs.Game_32Scene2Code.asyncCallback15398092 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Game_32Scene2Code.localVariables);
{gdjs.evtTools.sound.playSound(runtimeScene, "good morning. Human (AI ver).mp3", false, 65, 1);
}
gdjs.Game_32Scene2Code.localVariables.length = 0;
}
gdjs.Game_32Scene2Code.idToCallbackMap.set(15398092, gdjs.Game_32Scene2Code.asyncCallback15398092);
gdjs.Game_32Scene2Code.eventsList8 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Game_32Scene2Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(3), (runtimeScene) => (gdjs.Game_32Scene2Code.asyncCallback15398092(runtimeScene, asyncObjectsList)), 15398092, asyncObjectsList);
}
}

}


};gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32Scene2Code.GDPlayerObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDAI_95959595headObjects1Objects = Hashtable.newFrom({"AI_head": gdjs.Game_32Scene2Code.GDAI_9595headObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32Scene2Code.GDPlayerObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDtableObjects1Objects = Hashtable.newFrom({"table": gdjs.Game_32Scene2Code.GDtableObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32Scene2Code.GDPlayerObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDdeskObjects1Objects = Hashtable.newFrom({"desk": gdjs.Game_32Scene2Code.GDdeskObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32Scene2Code.GDPlayerObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDpicnic_95959595setObjects1Objects = Hashtable.newFrom({"picnic_set": gdjs.Game_32Scene2Code.GDpicnic_9595setObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32Scene2Code.GDPlayerObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GD_95959552293_95959551109Objects1Objects = Hashtable.newFrom({"책장": gdjs.Game_32Scene2Code.GD_9552293_9551109Objects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32Scene2Code.GDPlayerObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDbedObjects1Objects = Hashtable.newFrom({"bed": gdjs.Game_32Scene2Code.GDbedObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32Scene2Code.GDPlayerObjects1});
gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDbedObjects1Objects = Hashtable.newFrom({"bed": gdjs.Game_32Scene2Code.GDbedObjects1});
gdjs.Game_32Scene2Code.asyncCallback15389476 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Game_32Scene2Code.localVariables);
gdjs.Game_32Scene2Code.localVariables.length = 0;
}
gdjs.Game_32Scene2Code.idToCallbackMap.set(15389476, gdjs.Game_32Scene2Code.asyncCallback15389476);
gdjs.Game_32Scene2Code.eventsList9 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Game_32Scene2Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(4), (runtimeScene) => (gdjs.Game_32Scene2Code.asyncCallback15389476(runtimeScene, asyncObjectsList)), 15389476, asyncObjectsList);
}
}

}


};gdjs.Game_32Scene2Code.eventsList10 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Scene2Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDPlayerObjects1[i].hide();
}
}

{ //Subevents
gdjs.Game_32Scene2Code.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Scene2Code.GDPlayerObjects1);
{gdjs.evtsExt__FirstPersonCamera__LookFromObjectEyes.func(runtimeScene, gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects, "", null);
}
{gdjs.scene3d.camera.setCameraZ(runtimeScene, gdjs.scene3d.camera.getCameraZ(runtimeScene, "", 0) + (64), "", 0);
}
}

}


{


gdjs.Game_32Scene2Code.eventsList2(runtimeScene);
}


{


gdjs.Game_32Scene2Code.eventsList5(runtimeScene);
}


{


gdjs.Game_32Scene2Code.eventsList6(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Fadeblack2"), gdjs.Game_32Scene2Code.GDFadeblack2Objects1);
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDFadeblack2Objects1.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDFadeblack2Objects1[i].getBehavior("Opacity").setOpacity(0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Fadeblack"), gdjs.Game_32Scene2Code.GDFadeblackObjects1);
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDFadeblackObjects1.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDFadeblackObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
}

}


{


let isConditionTrue_0 = false;
{

{ //Subevents
gdjs.Game_32Scene2Code.eventsList7(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("invisible_wall"), gdjs.Game_32Scene2Code.GDinvisible_9595wallObjects1);
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDinvisible_9595wallObjects1.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDinvisible_9595wallObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Scene2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("invisible_wall"), gdjs.Game_32Scene2Code.GDinvisible_9595wallObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects, gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDinvisible_95959595wallObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32Scene2Code.GDPlayerObjects1 */
/* Reuse gdjs.Game_32Scene2Code.GDinvisible_9595wallObjects1 */
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDinvisible_95959595wallObjects1Objects, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Scene2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("TV"), gdjs.Game_32Scene2Code.GDTVObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects, gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDTVObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32Scene2Code.GDPlayerObjects1 */
/* Reuse gdjs.Game_32Scene2Code.GDTVObjects1 */
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDTVObjects1Objects, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("AI_head"), gdjs.Game_32Scene2Code.GDAI_9595headObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Scene2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects, gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDAI_95959595headObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32Scene2Code.GDAI_9595headObjects1 */
/* Reuse gdjs.Game_32Scene2Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDAI_95959595headObjects1Objects, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TV_Screen"), gdjs.Game_32Scene2Code.GDTV_9595ScreenObjects1);
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDTV_9595ScreenObjects1.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDTV_9595ScreenObjects1[i].setZOrder(1000);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("AI_head"), gdjs.Game_32Scene2Code.GDAI_9595headObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Scene2Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDAI_9595headObjects1.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDAI_9595headObjects1[i].getBehavior("Object3D").turnAroundZ(gdjs.evtTools.common.angleBetweenPositions((gdjs.Game_32Scene2Code.GDAI_9595headObjects1[i].getX()), (gdjs.Game_32Scene2Code.GDAI_9595headObjects1[i].getY()), (( gdjs.Game_32Scene2Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Game_32Scene2Code.GDPlayerObjects1[0].getX()), (( gdjs.Game_32Scene2Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Game_32Scene2Code.GDPlayerObjects1[0].getY())) - (gdjs.Game_32Scene2Code.GDAI_9595headObjects1[i].getAngle()) - 270);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("AI_head"), gdjs.Game_32Scene2Code.GDAI_9595headObjects1);
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDAI_9595headObjects1.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDAI_9595headObjects1[i].getBehavior("Object3D").setZ((gdjs.Game_32Scene2Code.GDAI_9595headObjects1[i].getZ()) + Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 2) * 0.3);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Obstacle"), gdjs.Game_32Scene2Code.GDObstacleObjects1);
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDObstacleObjects1.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDObstacleObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Scene2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("chicken"), gdjs.Game_32Scene2Code.GDchickenObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects, gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDchickenObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "eat-323883.mp3", false, 50, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Scene2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("chicken"), gdjs.Game_32Scene2Code.GDchickenObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects, gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDchickenObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "You're eating chicken. How does it taste(AI ver).mp3", false, 65, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Scene2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("chicken"), gdjs.Game_32Scene2Code.GDchickenObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects, gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDchickenObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32Scene2Code.GDchickenObjects1 */
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDchickenObjects1.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDchickenObjects1[i].deleteFromScene(runtimeScene);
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
gdjs.Game_32Scene2Code.eventsList8(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("AI_head"), gdjs.Game_32Scene2Code.GDAI_9595headObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Scene2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects, gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDAI_95959595headObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(15399924);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Don't bump into me, step back(AI ver2).mp3", false, 65, 1);
}
{runtimeScene.getGame().getVariables().getFromIndex(6).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Scene2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("table"), gdjs.Game_32Scene2Code.GDtableObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects, gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDtableObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(7).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(15402036);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "What do you watch on TV_Is it fun_(ai ver).mp3", false, 65, 1);
}
{runtimeScene.getGame().getVariables().getFromIndex(7).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Scene2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("desk"), gdjs.Game_32Scene2Code.GDdeskObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects, gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDdeskObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(8).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(15404364);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "What are you studying and how are you studying now(AI ver2).mp3", false, 65, 1);
}
{runtimeScene.getGame().getVariables().getFromIndex(8).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Scene2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("picnic_set"), gdjs.Game_32Scene2Code.GDpicnic_9595setObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects, gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDpicnic_95959595setObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(9).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "You're on a picnic (AI ver).mp3", false, 65, 1);
}
{runtimeScene.getGame().getVariables().getFromIndex(9).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Scene2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("책장"), gdjs.Game_32Scene2Code.GD_9552293_9551109Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects, gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GD_95959552293_95959551109Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(10).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(12354196);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "책장 대사 2(AI ver2).mp3", false, 65, 1);
}
{runtimeScene.getGame().getVariables().getFromIndex(10).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Scene2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("bed"), gdjs.Game_32Scene2Code.GDbedObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects, gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDbedObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(11).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(15213676);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "good night, human(AI ver2).mp3", false, 65, 1);
}
{runtimeScene.getGame().getVariables().getFromIndex(11).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Scene2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("bed"), gdjs.Game_32Scene2Code.GDbedObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDPlayerObjects1Objects, gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDbedObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Fadeblack2"), gdjs.Game_32Scene2Code.GDFadeblack2Objects1);
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDFadeblack2Objects1.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDFadeblack2Objects1[i].getBehavior("Opacity").setOpacity(gdjs.Game_32Scene2Code.GDFadeblack2Objects1[i].getBehavior("Opacity").getOpacity() + (255 / (10000 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene))));
}
}

{ //Subevents
gdjs.Game_32Scene2Code.eventsList9(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Fadeblack2"), gdjs.Game_32Scene2Code.GDFadeblack2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32Scene2Code.GDFadeblack2Objects1.length;i<l;++i) {
    if ( gdjs.Game_32Scene2Code.GDFadeblack2Objects1[i].getBehavior("Opacity").getOpacity() == 255 ) {
        isConditionTrue_0 = true;
        gdjs.Game_32Scene2Code.GDFadeblack2Objects1[k] = gdjs.Game_32Scene2Code.GDFadeblack2Objects1[i];
        ++k;
    }
}
gdjs.Game_32Scene2Code.GDFadeblack2Objects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(15197748);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "3", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Game_32Scene2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Game_32Scene2Code.GDGroundObjects1.length = 0;
gdjs.Game_32Scene2Code.GDGroundObjects2.length = 0;
gdjs.Game_32Scene2Code.GDGroundObjects3.length = 0;
gdjs.Game_32Scene2Code.GDObstacleObjects1.length = 0;
gdjs.Game_32Scene2Code.GDObstacleObjects2.length = 0;
gdjs.Game_32Scene2Code.GDObstacleObjects3.length = 0;
gdjs.Game_32Scene2Code.GDPushableBoxObjects1.length = 0;
gdjs.Game_32Scene2Code.GDPushableBoxObjects2.length = 0;
gdjs.Game_32Scene2Code.GDPushableBoxObjects3.length = 0;
gdjs.Game_32Scene2Code.GDSkyboxObjects1.length = 0;
gdjs.Game_32Scene2Code.GDSkyboxObjects2.length = 0;
gdjs.Game_32Scene2Code.GDSkyboxObjects3.length = 0;
gdjs.Game_32Scene2Code.GDPlayerObjects1.length = 0;
gdjs.Game_32Scene2Code.GDPlayerObjects2.length = 0;
gdjs.Game_32Scene2Code.GDPlayerObjects3.length = 0;
gdjs.Game_32Scene2Code.GDControlsToggleObjects1.length = 0;
gdjs.Game_32Scene2Code.GDControlsToggleObjects2.length = 0;
gdjs.Game_32Scene2Code.GDControlsToggleObjects3.length = 0;
gdjs.Game_32Scene2Code.GDAI_9595headObjects1.length = 0;
gdjs.Game_32Scene2Code.GDAI_9595headObjects2.length = 0;
gdjs.Game_32Scene2Code.GDAI_9595headObjects3.length = 0;
gdjs.Game_32Scene2Code.GDbedObjects1.length = 0;
gdjs.Game_32Scene2Code.GDbedObjects2.length = 0;
gdjs.Game_32Scene2Code.GDbedObjects3.length = 0;
gdjs.Game_32Scene2Code.GDinvisible_9595wallObjects1.length = 0;
gdjs.Game_32Scene2Code.GDinvisible_9595wallObjects2.length = 0;
gdjs.Game_32Scene2Code.GDinvisible_9595wallObjects3.length = 0;
gdjs.Game_32Scene2Code.GDTVObjects1.length = 0;
gdjs.Game_32Scene2Code.GDTVObjects2.length = 0;
gdjs.Game_32Scene2Code.GDTVObjects3.length = 0;
gdjs.Game_32Scene2Code.GDTV_9595ScreenObjects1.length = 0;
gdjs.Game_32Scene2Code.GDTV_9595ScreenObjects2.length = 0;
gdjs.Game_32Scene2Code.GDTV_9595ScreenObjects3.length = 0;
gdjs.Game_32Scene2Code.GDtableObjects1.length = 0;
gdjs.Game_32Scene2Code.GDtableObjects2.length = 0;
gdjs.Game_32Scene2Code.GDtableObjects3.length = 0;
gdjs.Game_32Scene2Code.GDtreeObjects1.length = 0;
gdjs.Game_32Scene2Code.GDtreeObjects2.length = 0;
gdjs.Game_32Scene2Code.GDtreeObjects3.length = 0;
gdjs.Game_32Scene2Code.GDtable_95952Objects1.length = 0;
gdjs.Game_32Scene2Code.GDtable_95952Objects2.length = 0;
gdjs.Game_32Scene2Code.GDtable_95952Objects3.length = 0;
gdjs.Game_32Scene2Code.GDchickenObjects1.length = 0;
gdjs.Game_32Scene2Code.GDchickenObjects2.length = 0;
gdjs.Game_32Scene2Code.GDchickenObjects3.length = 0;
gdjs.Game_32Scene2Code.GDpicnic_9595setObjects1.length = 0;
gdjs.Game_32Scene2Code.GDpicnic_9595setObjects2.length = 0;
gdjs.Game_32Scene2Code.GDpicnic_9595setObjects3.length = 0;
gdjs.Game_32Scene2Code.GD_9552293_9551109Objects1.length = 0;
gdjs.Game_32Scene2Code.GD_9552293_9551109Objects2.length = 0;
gdjs.Game_32Scene2Code.GD_9552293_9551109Objects3.length = 0;
gdjs.Game_32Scene2Code.GDdeskObjects1.length = 0;
gdjs.Game_32Scene2Code.GDdeskObjects2.length = 0;
gdjs.Game_32Scene2Code.GDdeskObjects3.length = 0;
gdjs.Game_32Scene2Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.Game_32Scene2Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.Game_32Scene2Code.GDNewTiledSpriteObjects3.length = 0;
gdjs.Game_32Scene2Code.GDFadeblackObjects1.length = 0;
gdjs.Game_32Scene2Code.GDFadeblackObjects2.length = 0;
gdjs.Game_32Scene2Code.GDFadeblackObjects3.length = 0;
gdjs.Game_32Scene2Code.GDMusic_9595managerObjects1.length = 0;
gdjs.Game_32Scene2Code.GDMusic_9595managerObjects2.length = 0;
gdjs.Game_32Scene2Code.GDMusic_9595managerObjects3.length = 0;
gdjs.Game_32Scene2Code.GDFadeblack2Objects1.length = 0;
gdjs.Game_32Scene2Code.GDFadeblack2Objects2.length = 0;
gdjs.Game_32Scene2Code.GDFadeblack2Objects3.length = 0;
gdjs.Game_32Scene2Code.GDFadeblack3Objects1.length = 0;
gdjs.Game_32Scene2Code.GDFadeblack3Objects2.length = 0;
gdjs.Game_32Scene2Code.GDFadeblack3Objects3.length = 0;
gdjs.Game_32Scene2Code.GDFadeblack4Objects1.length = 0;
gdjs.Game_32Scene2Code.GDFadeblack4Objects2.length = 0;
gdjs.Game_32Scene2Code.GDFadeblack4Objects3.length = 0;
gdjs.Game_32Scene2Code.GDFadeblack5Objects1.length = 0;
gdjs.Game_32Scene2Code.GDFadeblack5Objects2.length = 0;
gdjs.Game_32Scene2Code.GDFadeblack5Objects3.length = 0;

gdjs.Game_32Scene2Code.eventsList10(runtimeScene);
gdjs.Game_32Scene2Code.GDGroundObjects1.length = 0;
gdjs.Game_32Scene2Code.GDGroundObjects2.length = 0;
gdjs.Game_32Scene2Code.GDGroundObjects3.length = 0;
gdjs.Game_32Scene2Code.GDObstacleObjects1.length = 0;
gdjs.Game_32Scene2Code.GDObstacleObjects2.length = 0;
gdjs.Game_32Scene2Code.GDObstacleObjects3.length = 0;
gdjs.Game_32Scene2Code.GDPushableBoxObjects1.length = 0;
gdjs.Game_32Scene2Code.GDPushableBoxObjects2.length = 0;
gdjs.Game_32Scene2Code.GDPushableBoxObjects3.length = 0;
gdjs.Game_32Scene2Code.GDSkyboxObjects1.length = 0;
gdjs.Game_32Scene2Code.GDSkyboxObjects2.length = 0;
gdjs.Game_32Scene2Code.GDSkyboxObjects3.length = 0;
gdjs.Game_32Scene2Code.GDPlayerObjects1.length = 0;
gdjs.Game_32Scene2Code.GDPlayerObjects2.length = 0;
gdjs.Game_32Scene2Code.GDPlayerObjects3.length = 0;
gdjs.Game_32Scene2Code.GDControlsToggleObjects1.length = 0;
gdjs.Game_32Scene2Code.GDControlsToggleObjects2.length = 0;
gdjs.Game_32Scene2Code.GDControlsToggleObjects3.length = 0;
gdjs.Game_32Scene2Code.GDAI_9595headObjects1.length = 0;
gdjs.Game_32Scene2Code.GDAI_9595headObjects2.length = 0;
gdjs.Game_32Scene2Code.GDAI_9595headObjects3.length = 0;
gdjs.Game_32Scene2Code.GDbedObjects1.length = 0;
gdjs.Game_32Scene2Code.GDbedObjects2.length = 0;
gdjs.Game_32Scene2Code.GDbedObjects3.length = 0;
gdjs.Game_32Scene2Code.GDinvisible_9595wallObjects1.length = 0;
gdjs.Game_32Scene2Code.GDinvisible_9595wallObjects2.length = 0;
gdjs.Game_32Scene2Code.GDinvisible_9595wallObjects3.length = 0;
gdjs.Game_32Scene2Code.GDTVObjects1.length = 0;
gdjs.Game_32Scene2Code.GDTVObjects2.length = 0;
gdjs.Game_32Scene2Code.GDTVObjects3.length = 0;
gdjs.Game_32Scene2Code.GDTV_9595ScreenObjects1.length = 0;
gdjs.Game_32Scene2Code.GDTV_9595ScreenObjects2.length = 0;
gdjs.Game_32Scene2Code.GDTV_9595ScreenObjects3.length = 0;
gdjs.Game_32Scene2Code.GDtableObjects1.length = 0;
gdjs.Game_32Scene2Code.GDtableObjects2.length = 0;
gdjs.Game_32Scene2Code.GDtableObjects3.length = 0;
gdjs.Game_32Scene2Code.GDtreeObjects1.length = 0;
gdjs.Game_32Scene2Code.GDtreeObjects2.length = 0;
gdjs.Game_32Scene2Code.GDtreeObjects3.length = 0;
gdjs.Game_32Scene2Code.GDtable_95952Objects1.length = 0;
gdjs.Game_32Scene2Code.GDtable_95952Objects2.length = 0;
gdjs.Game_32Scene2Code.GDtable_95952Objects3.length = 0;
gdjs.Game_32Scene2Code.GDchickenObjects1.length = 0;
gdjs.Game_32Scene2Code.GDchickenObjects2.length = 0;
gdjs.Game_32Scene2Code.GDchickenObjects3.length = 0;
gdjs.Game_32Scene2Code.GDpicnic_9595setObjects1.length = 0;
gdjs.Game_32Scene2Code.GDpicnic_9595setObjects2.length = 0;
gdjs.Game_32Scene2Code.GDpicnic_9595setObjects3.length = 0;
gdjs.Game_32Scene2Code.GD_9552293_9551109Objects1.length = 0;
gdjs.Game_32Scene2Code.GD_9552293_9551109Objects2.length = 0;
gdjs.Game_32Scene2Code.GD_9552293_9551109Objects3.length = 0;
gdjs.Game_32Scene2Code.GDdeskObjects1.length = 0;
gdjs.Game_32Scene2Code.GDdeskObjects2.length = 0;
gdjs.Game_32Scene2Code.GDdeskObjects3.length = 0;
gdjs.Game_32Scene2Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.Game_32Scene2Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.Game_32Scene2Code.GDNewTiledSpriteObjects3.length = 0;
gdjs.Game_32Scene2Code.GDFadeblackObjects1.length = 0;
gdjs.Game_32Scene2Code.GDFadeblackObjects2.length = 0;
gdjs.Game_32Scene2Code.GDFadeblackObjects3.length = 0;
gdjs.Game_32Scene2Code.GDMusic_9595managerObjects1.length = 0;
gdjs.Game_32Scene2Code.GDMusic_9595managerObjects2.length = 0;
gdjs.Game_32Scene2Code.GDMusic_9595managerObjects3.length = 0;
gdjs.Game_32Scene2Code.GDFadeblack2Objects1.length = 0;
gdjs.Game_32Scene2Code.GDFadeblack2Objects2.length = 0;
gdjs.Game_32Scene2Code.GDFadeblack2Objects3.length = 0;
gdjs.Game_32Scene2Code.GDFadeblack3Objects1.length = 0;
gdjs.Game_32Scene2Code.GDFadeblack3Objects2.length = 0;
gdjs.Game_32Scene2Code.GDFadeblack3Objects3.length = 0;
gdjs.Game_32Scene2Code.GDFadeblack4Objects1.length = 0;
gdjs.Game_32Scene2Code.GDFadeblack4Objects2.length = 0;
gdjs.Game_32Scene2Code.GDFadeblack4Objects3.length = 0;
gdjs.Game_32Scene2Code.GDFadeblack5Objects1.length = 0;
gdjs.Game_32Scene2Code.GDFadeblack5Objects2.length = 0;
gdjs.Game_32Scene2Code.GDFadeblack5Objects3.length = 0;


return;

}

gdjs['Game_32Scene2Code'] = gdjs.Game_32Scene2Code;
