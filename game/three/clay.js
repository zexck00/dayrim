/* Everything of clay mode that only the clay screen and explore mode need, in a file of its own (vendor/clay.js), so the game starts as fast as before. Three.js is handed in from
   the 3D module that is there already (CLAY_THREE in three/world.js). */
export {createClayShow} from './clay-show.js';
export {createClayCast} from './clay-cast.js';
export {clayModel} from './clay-model.js';
export {ClaySmooth,ClaySmoothAll} from './clay-smooth.js';
export {ClayStage} from './clay/clay-stage.js';
