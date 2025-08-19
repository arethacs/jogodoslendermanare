gdjs.fase1Code = {};
gdjs.fase1Code.localVariables = [];
gdjs.fase1Code.GDcenarioObjects1= [];
gdjs.fase1Code.GDcenarioObjects2= [];
gdjs.fase1Code.GDmoedaObjects1= [];
gdjs.fase1Code.GDmoedaObjects2= [];
gdjs.fase1Code.GDblocoterraObjects1= [];
gdjs.fase1Code.GDblocoterraObjects2= [];
gdjs.fase1Code.GDconjuntodearvoresObjects1= [];
gdjs.fase1Code.GDconjuntodearvoresObjects2= [];
gdjs.fase1Code.GDarvore1Objects1= [];
gdjs.fase1Code.GDarvore1Objects2= [];
gdjs.fase1Code.GDripObjects1= [];
gdjs.fase1Code.GDripObjects2= [];
gdjs.fase1Code.GDlavaObjects1= [];
gdjs.fase1Code.GDlavaObjects2= [];
gdjs.fase1Code.GDpersonagemObjects1= [];
gdjs.fase1Code.GDpersonagemObjects2= [];
gdjs.fase1Code.GDbauObjects1= [];
gdjs.fase1Code.GDbauObjects2= [];
gdjs.fase1Code.GDvida1Objects1= [];
gdjs.fase1Code.GDvida1Objects2= [];
gdjs.fase1Code.GDinimigo1Objects1= [];
gdjs.fase1Code.GDinimigo1Objects2= [];
gdjs.fase1Code.GDinimigo2Objects1= [];
gdjs.fase1Code.GDinimigo2Objects2= [];
gdjs.fase1Code.GDNewTextObjects1= [];
gdjs.fase1Code.GDNewTextObjects2= [];
gdjs.fase1Code.GDNewBBTextObjects1= [];
gdjs.fase1Code.GDNewBBTextObjects2= [];
gdjs.fase1Code.GDvida0Objects1= [];
gdjs.fase1Code.GDvida0Objects2= [];
gdjs.fase1Code.GDNewSpriteObjects1= [];
gdjs.fase1Code.GDNewSpriteObjects2= [];
gdjs.fase1Code.GDNewSprite2Objects1= [];
gdjs.fase1Code.GDNewSprite2Objects2= [];


gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDpersonagemObjects1Objects = Hashtable.newFrom({"personagem": gdjs.fase1Code.GDpersonagemObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDmoedaObjects1Objects = Hashtable.newFrom({"moeda": gdjs.fase1Code.GDmoedaObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDpersonagemObjects1Objects = Hashtable.newFrom({"personagem": gdjs.fase1Code.GDpersonagemObjects1});
gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDinimigo1Objects1Objects = Hashtable.newFrom({"inimigo1": gdjs.fase1Code.GDinimigo1Objects1});
gdjs.fase1Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("moeda"), gdjs.fase1Code.GDmoedaObjects1);
gdjs.copyArray(runtimeScene.getObjects("personagem"), gdjs.fase1Code.GDpersonagemObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDpersonagemObjects1Objects, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDmoedaObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewBBText"), gdjs.fase1Code.GDNewBBTextObjects1);
/* Reuse gdjs.fase1Code.GDmoedaObjects1 */
{for(var i = 0, len = gdjs.fase1Code.GDmoedaObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDmoedaObjects1[i].deleteFromScene(runtimeScene);
}
}{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}{for(var i = 0, len = gdjs.fase1Code.GDNewBBTextObjects1.length ;i < len;++i) {
    gdjs.fase1Code.GDNewBBTextObjects1[i].setBBText("Score: " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("inimigo1"), gdjs.fase1Code.GDinimigo1Objects1);
gdjs.copyArray(runtimeScene.getObjects("personagem"), gdjs.fase1Code.GDpersonagemObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDpersonagemObjects1Objects, gdjs.fase1Code.mapOfGDgdjs_9546fase1Code_9546GDinimigo1Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9531308);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("vida1"), gdjs.fase1Code.GDvida1Objects1);
{for(var i = 0, len = gdjs.fase1Code.GDvida1Objects1.length ;i < len;++i) {
    gdjs.fase1Code.GDvida1Objects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("personagem"), gdjs.fase1Code.GDpersonagemObjects1);
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.fase1Code.GDpersonagemObjects1.length !== 0 ? gdjs.fase1Code.GDpersonagemObjects1[0] : null), true, "", 0);
}}

}


};

gdjs.fase1Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.fase1Code.GDcenarioObjects1.length = 0;
gdjs.fase1Code.GDcenarioObjects2.length = 0;
gdjs.fase1Code.GDmoedaObjects1.length = 0;
gdjs.fase1Code.GDmoedaObjects2.length = 0;
gdjs.fase1Code.GDblocoterraObjects1.length = 0;
gdjs.fase1Code.GDblocoterraObjects2.length = 0;
gdjs.fase1Code.GDconjuntodearvoresObjects1.length = 0;
gdjs.fase1Code.GDconjuntodearvoresObjects2.length = 0;
gdjs.fase1Code.GDarvore1Objects1.length = 0;
gdjs.fase1Code.GDarvore1Objects2.length = 0;
gdjs.fase1Code.GDripObjects1.length = 0;
gdjs.fase1Code.GDripObjects2.length = 0;
gdjs.fase1Code.GDlavaObjects1.length = 0;
gdjs.fase1Code.GDlavaObjects2.length = 0;
gdjs.fase1Code.GDpersonagemObjects1.length = 0;
gdjs.fase1Code.GDpersonagemObjects2.length = 0;
gdjs.fase1Code.GDbauObjects1.length = 0;
gdjs.fase1Code.GDbauObjects2.length = 0;
gdjs.fase1Code.GDvida1Objects1.length = 0;
gdjs.fase1Code.GDvida1Objects2.length = 0;
gdjs.fase1Code.GDinimigo1Objects1.length = 0;
gdjs.fase1Code.GDinimigo1Objects2.length = 0;
gdjs.fase1Code.GDinimigo2Objects1.length = 0;
gdjs.fase1Code.GDinimigo2Objects2.length = 0;
gdjs.fase1Code.GDNewTextObjects1.length = 0;
gdjs.fase1Code.GDNewTextObjects2.length = 0;
gdjs.fase1Code.GDNewBBTextObjects1.length = 0;
gdjs.fase1Code.GDNewBBTextObjects2.length = 0;
gdjs.fase1Code.GDvida0Objects1.length = 0;
gdjs.fase1Code.GDvida0Objects2.length = 0;
gdjs.fase1Code.GDNewSpriteObjects1.length = 0;
gdjs.fase1Code.GDNewSpriteObjects2.length = 0;
gdjs.fase1Code.GDNewSprite2Objects1.length = 0;
gdjs.fase1Code.GDNewSprite2Objects2.length = 0;

gdjs.fase1Code.eventsList0(runtimeScene);
gdjs.fase1Code.GDcenarioObjects1.length = 0;
gdjs.fase1Code.GDcenarioObjects2.length = 0;
gdjs.fase1Code.GDmoedaObjects1.length = 0;
gdjs.fase1Code.GDmoedaObjects2.length = 0;
gdjs.fase1Code.GDblocoterraObjects1.length = 0;
gdjs.fase1Code.GDblocoterraObjects2.length = 0;
gdjs.fase1Code.GDconjuntodearvoresObjects1.length = 0;
gdjs.fase1Code.GDconjuntodearvoresObjects2.length = 0;
gdjs.fase1Code.GDarvore1Objects1.length = 0;
gdjs.fase1Code.GDarvore1Objects2.length = 0;
gdjs.fase1Code.GDripObjects1.length = 0;
gdjs.fase1Code.GDripObjects2.length = 0;
gdjs.fase1Code.GDlavaObjects1.length = 0;
gdjs.fase1Code.GDlavaObjects2.length = 0;
gdjs.fase1Code.GDpersonagemObjects1.length = 0;
gdjs.fase1Code.GDpersonagemObjects2.length = 0;
gdjs.fase1Code.GDbauObjects1.length = 0;
gdjs.fase1Code.GDbauObjects2.length = 0;
gdjs.fase1Code.GDvida1Objects1.length = 0;
gdjs.fase1Code.GDvida1Objects2.length = 0;
gdjs.fase1Code.GDinimigo1Objects1.length = 0;
gdjs.fase1Code.GDinimigo1Objects2.length = 0;
gdjs.fase1Code.GDinimigo2Objects1.length = 0;
gdjs.fase1Code.GDinimigo2Objects2.length = 0;
gdjs.fase1Code.GDNewTextObjects1.length = 0;
gdjs.fase1Code.GDNewTextObjects2.length = 0;
gdjs.fase1Code.GDNewBBTextObjects1.length = 0;
gdjs.fase1Code.GDNewBBTextObjects2.length = 0;
gdjs.fase1Code.GDvida0Objects1.length = 0;
gdjs.fase1Code.GDvida0Objects2.length = 0;
gdjs.fase1Code.GDNewSpriteObjects1.length = 0;
gdjs.fase1Code.GDNewSpriteObjects2.length = 0;
gdjs.fase1Code.GDNewSprite2Objects1.length = 0;
gdjs.fase1Code.GDNewSprite2Objects2.length = 0;


return;

}

gdjs['fase1Code'] = gdjs.fase1Code;
