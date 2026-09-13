"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Terrain = void 0;
const DataObject_1 = require("@civ-clone/core-data-object/DataObject");
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const Created_1 = require("./Rules/Created");
class Terrain extends DataObject_1.DataObject {
    constructor(ruleRegistry = RuleRegistry_1.instance) {
        super();
        this._ruleRegistry = ruleRegistry;
        this._ruleRegistry.process(Created_1.default, this);
    }
    clone() {
        const clone = new this.constructor(this._ruleRegistry);
        // TODO: make a `Cloned` `Rule` to handle cloning features
        // clone
        //   .features()
        //   .push(
        //     ...this.#features.map(
        //       (feature: TerrainFeature): TerrainFeature => feature.clone()
        //     )
        //   );
        return clone;
    }
}
exports.Terrain = Terrain;
Terrain.transient = ['_ruleRegistry'];
exports.default = Terrain;
//# sourceMappingURL=Terrain.js.map