import ModelObject, { live } from "../ModelObject";

export class FanMonitor extends ModelObject {
    max: number = 0;
    min: number = 0;
    spinUpTime: number = 3;
}

export class FanThermostaticControl extends ModelObject {
    highTemperature: number | null = null;
    lowTemperature: number | null = null;
    sensors: Array<number> = [];
}

export class Fan extends ModelObject {
    constructor() {
        super();
        ModelObject.wrapModelProperty(this, "monitor", FanMonitor);
    }

    @live actualValue: number = 0;
    blip: number = 0.1;
    frequency: number = 250;
    max: number = 1;
    min: number = 0;
    monitor: FanMonitor | null = null;
    name: string = "";
    @live requestedValue: number = 0;
    @live rpm: number = -1;
    tachoPpr: number = 2.0;
    readonly thermostatic: FanThermostaticControl = new FanThermostaticControl();
}

export default Fan
