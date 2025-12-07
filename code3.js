gdjs.Untitled_32sceneCode = {};
gdjs.Untitled_32sceneCode.localVariables = [];
gdjs.Untitled_32sceneCode.idToCallbackMap = new Map();
gdjs.Untitled_32sceneCode.GDHuman_9595_9595AIObjects1= [];
gdjs.Untitled_32sceneCode.GDHuman_9595_9595AIObjects2= [];
gdjs.Untitled_32sceneCode.GDpress_9595any_9595key_9595to_9595startObjects1= [];
gdjs.Untitled_32sceneCode.GDpress_9595any_9595key_9595to_9595startObjects2= [];
gdjs.Untitled_32sceneCode.GD_9554364_9551648Objects1= [];
gdjs.Untitled_32sceneCode.GD_9554364_9551648Objects2= [];
gdjs.Untitled_32sceneCode.GDFadeblackObjects1= [];
gdjs.Untitled_32sceneCode.GDFadeblackObjects2= [];
gdjs.Untitled_32sceneCode.GDMusic_9595managerObjects1= [];
gdjs.Untitled_32sceneCode.GDMusic_9595managerObjects2= [];
gdjs.Untitled_32sceneCode.GDFadeblack2Objects1= [];
gdjs.Untitled_32sceneCode.GDFadeblack2Objects2= [];
gdjs.Untitled_32sceneCode.GDFadeblack3Objects1= [];
gdjs.Untitled_32sceneCode.GDFadeblack3Objects2= [];
gdjs.Untitled_32sceneCode.GDFadeblack4Objects1= [];
gdjs.Untitled_32sceneCode.GDFadeblack4Objects2= [];
gdjs.Untitled_32sceneCode.GDFadeblack5Objects1= [];
gdjs.Untitled_32sceneCode.GDFadeblack5Objects2= [];


gdjs.Untitled_32sceneCode.asyncCallback10962900 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Untitled_32sceneCode.localVariables);
gdjs.Untitled_32sceneCode.localVariables.length = 0;
}
gdjs.Untitled_32sceneCode.idToCallbackMap.set(10962900, gdjs.Untitled_32sceneCode.asyncCallback10962900);
gdjs.Untitled_32sceneCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Untitled_32sceneCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(4), (runtimeScene) => (gdjs.Untitled_32sceneCode.asyncCallback10962900(runtimeScene, asyncObjectsList)), 10962900, asyncObjectsList);
}
}

}


};gdjs.Untitled_32sceneCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.anyKeyPressed(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game Scene", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Fadeblack4"), gdjs.Untitled_32sceneCode.GDFadeblack4Objects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDFadeblack4Objects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDFadeblack4Objects1[i].getBehavior("Opacity").setOpacity(0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.anyKeyPressed(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Fadeblack4"), gdjs.Untitled_32sceneCode.GDFadeblack4Objects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDFadeblack4Objects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDFadeblack4Objects1[i].getBehavior("Opacity").setOpacity(gdjs.Untitled_32sceneCode.GDFadeblack4Objects1[i].getBehavior("Opacity").getOpacity() + (255 / (10000 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene))));
}
}

{ //Subevents
gdjs.Untitled_32sceneCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "BlinkTimer") <= 0.5;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("press_any_key_to_start"), gdjs.Untitled_32sceneCode.GDpress_9595any_9595key_9595to_9595startObjects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDpress_9595any_9595key_9595to_9595startObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDpress_9595any_9595key_9595to_9595startObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "BlinkTimer");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("press_any_key_to_start"), gdjs.Untitled_32sceneCode.GDpress_9595any_9595key_9595to_9595startObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDpress_9595any_9595key_9595to_9595startObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDpress_9595any_9595key_9595to_9595startObjects1[i].getBehavior("Opacity").getOpacity() == 0 ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDpress_9595any_9595key_9595to_9595startObjects1[k] = gdjs.Untitled_32sceneCode.GDpress_9595any_9595key_9595to_9595startObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDpress_9595any_9595key_9595to_9595startObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDpress_9595any_9595key_9595to_9595startObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDpress_9595any_9595key_9595to_9595startObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDpress_9595any_9595key_9595to_9595startObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "BlinkTimer");
}
}

}


};

gdjs.Untitled_32sceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Untitled_32sceneCode.GDHuman_9595_9595AIObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDHuman_9595_9595AIObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDpress_9595any_9595key_9595to_9595startObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDpress_9595any_9595key_9595to_9595startObjects2.length = 0;
gdjs.Untitled_32sceneCode.GD_9554364_9551648Objects1.length = 0;
gdjs.Untitled_32sceneCode.GD_9554364_9551648Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDFadeblackObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDFadeblackObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDMusic_9595managerObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDMusic_9595managerObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDFadeblack2Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDFadeblack2Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDFadeblack3Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDFadeblack3Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDFadeblack4Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDFadeblack4Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDFadeblack5Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDFadeblack5Objects2.length = 0;

gdjs.Untitled_32sceneCode.eventsList1(runtimeScene);
gdjs.Untitled_32sceneCode.GDHuman_9595_9595AIObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDHuman_9595_9595AIObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDpress_9595any_9595key_9595to_9595startObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDpress_9595any_9595key_9595to_9595startObjects2.length = 0;
gdjs.Untitled_32sceneCode.GD_9554364_9551648Objects1.length = 0;
gdjs.Untitled_32sceneCode.GD_9554364_9551648Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDFadeblackObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDFadeblackObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDMusic_9595managerObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDMusic_9595managerObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDFadeblack2Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDFadeblack2Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDFadeblack3Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDFadeblack3Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDFadeblack4Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDFadeblack4Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDFadeblack5Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDFadeblack5Objects2.length = 0;


return;

}

gdjs['Untitled_32sceneCode'] = gdjs.Untitled_32sceneCode;
