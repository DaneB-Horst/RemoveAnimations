// ======================
// Remove Animations
// Made by Dane
// ======================

(function buildUI(thisObj) {

    var cbExpressions, cbKeyframes, cbTextAnimators;
    var cbEffects, cbParenting, cbTimeRemap;

    function removeExpressions(group){
        for (var i=1;i<=group.numProperties;i++){
            var prop=group.property(i);
            if(!prop) continue;
            if(prop.propertyType===PropertyType.PROPERTY){
                try{
                    if(prop.canSetExpression) prop.expression="";
                }catch(e){}
            }else{
                removeExpressions(prop);
            }
        }
    }

    function removeKeyframes(group){
        for (var i=1;i<=group.numProperties;i++){
            var prop=group.property(i);
            if(!prop) continue;
            if(prop.propertyType===PropertyType.PROPERTY){
                try{
                    if(prop.numKeys>0){
                        var v=prop.value;
                        while(prop.numKeys>0) prop.removeKey(1);
                        prop.setValue(v);
                    }
                }catch(e){}
            }else{
                removeKeyframes(prop);
            }
        }
    }

    function removeAnimations(){
        app.beginUndoGroup("Remove Animations");

        var comp=app.project.activeItem;
        if(!(comp instanceof CompItem)){
            alert("Please open a composition.");
            app.endUndoGroup();
            return;
        }

        if(comp.selectedLayers.length===0){
            alert("Please select at least one layer.");
            app.endUndoGroup();
            return;
        }

        for(var l=0;l<comp.selectedLayers.length;l++){
            var layer=comp.selectedLayers[l];

            if(cbExpressions.value) removeExpressions(layer);

            if(cbEffects.value){
                var effects=layer.property("ADBE Effect Parade");
                if(effects){
                    while(effects.numProperties>0){
                        try{effects.property(1).remove();}catch(e){break;}
                    }
                }
            }

            if(cbTextAnimators.value){
                var textProps=layer.property("ADBE Text Properties");
                if(textProps){
                    var anim=textProps.property("ADBE Text Animators");
                    if(anim){
                        while(anim.numProperties>0){
                            try{anim.property(1).remove();}catch(e){break;}
                        }
                    }
                }
            }

            if(cbKeyframes.value) removeKeyframes(layer);

            if(cbParenting.value){
                try{layer.parent=null;}catch(e){}
            }

            if(cbTimeRemap.value){
                try{
                    if(layer.canSetTimeRemapEnabled && layer.timeRemapEnabled){
                        layer.timeRemapEnabled=false;
                    }
                }catch(e){}
            }
        }

        app.endUndoGroup();
    }

    var win=(thisObj instanceof Panel)?
        thisObj:
        new Window("palette","Remove Animations",undefined,{resizeable:true});

    win.orientation="column";
    win.alignChildren=["fill","top"];
    win.spacing=5;
    win.margins=10;

    var p1=win.add("panel",undefined,"Animation");
    p1.orientation="column";
    p1.alignChildren="left";
    cbExpressions=p1.add("checkbox",undefined,"Remove Expressions"); cbExpressions.value=true;
    cbKeyframes=p1.add("checkbox",undefined,"Remove Keyframes"); cbKeyframes.value=true;
    cbTextAnimators=p1.add("checkbox",undefined,"Remove Text Animators"); cbTextAnimators.value=true;

    var p2=win.add("panel",undefined,"Effects");
    p2.orientation="column";
    p2.alignChildren="left";
    cbEffects=p2.add("checkbox",undefined,"Remove Effects"); cbEffects.value=true;

    var p3=win.add("panel",undefined,"Layer");
    p3.orientation="column";
    p3.alignChildren="left";
    cbParenting=p3.add("checkbox",undefined,"Remove Parenting");
    cbTimeRemap=p3.add("checkbox",undefined,"Remove Time Remapping");

    var g=win.add("group");
    var btnAll=g.add("button",undefined,"All");
    var btnNone=g.add("button",undefined,"None");

    var btnRemove=win.add("button",undefined,"Remove Selected");
    btnRemove.preferredSize.height=35;

    btnAll.onClick=function(){
        cbExpressions.value=true;
        cbKeyframes.value=true;
        cbTextAnimators.value=true;
        cbEffects.value=true;
        cbParenting.value=true;
        cbTimeRemap.value=true;
    };

    btnNone.onClick=function(){
        cbExpressions.value=false;
        cbKeyframes.value=false;
        cbTextAnimators.value=false;
        cbEffects.value=false;
        cbParenting.value=false;
        cbTimeRemap.value=false;
    };

    btnRemove.onClick=removeAnimations;

    if(win instanceof Window){
        win.center();
        win.show();
    }else{
        win.layout.layout(true);
        win.layout.resize();
    }

})(this);
