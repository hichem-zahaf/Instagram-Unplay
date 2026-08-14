const showLog = false;
function log() {
    showLog && console.log.apply(console, arguments);
}

chrome.commands.onCommand.addListener((command) => {
    log(`Command "${command}" triggered`);

    const clamp = (num, min, max) => Math.max(Math.min(num, max), min);
    const clampVolume = num => clamp(num, 0, 1);
    const clampPlaybackRate = num => clamp(num, 0.0625 / 8, 128);

    // We want the playback rate to be in multiples of 12.5%. The chrome html5 GUI shows buttons for
    // each 25% step, and if the speed matches one of the options, the GUI will show a checkmark for that speed.
    // So its desirable to use 25% speed steps. But we want more precision, and so will use 12.5% and just deal with
    // only seeing a checked option for some of the speeds. But we will also make the step snap to the nearest
    // multiple of 12.5% in case the user somehow ended up with a weird multiple like 113%, possibly from another
    // extension, which would cause them to never see their speed check marked.
    function snapToStepSize(num, stepSize = 0.125) {
        return stepSize * Math.round(num / stepSize);
    }

    const defaults = {
        volumeLevel: 1,
        playbackRate: 1,
        volumeAdjustmentStepSize: 0.1,
        playbackRateAdjustmentStepSize: 0.125,
    };
    chrome.storage.local.get(defaults, function(vals) {
        switch (command) {
            case 'volume-increase':
                chrome.storage.local.set({volumeLevel: clampVolume(vals.volumeLevel + vals.volumeAdjustmentStepSize)});
                break;
            case 'volume-decrease':
                chrome.storage.local.set({volumeLevel: clampVolume(vals.volumeLevel - vals.volumeAdjustmentStepSize)});
                break;
            case 'playback-speed-increase':
                chrome.storage.local.set({playbackRate: snapToStepSize(clampPlaybackRate(vals.playbackRate + vals.playbackRateAdjustmentStepSize))});
                break;
            case 'playback-speed-decrease':
                chrome.storage.local.set({playbackRate: snapToStepSize(clampPlaybackRate(vals.playbackRate - vals.playbackRateAdjustmentStepSize))});
                break;
            case 'playback-speed-reset':
                chrome.storage.local.set({playbackRate: 1});
                break;
            default:
            // unexpected command.
        }
    });

});