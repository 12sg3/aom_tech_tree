import { getDefaultTree, getConnections, getConnectionPoints, CARET_TYPES, formatName, BONUS_MULTIPLIER_CLASSES, BONUS_MULTIPLIER_DISPLAY_STR, unit } from "./techtree.js";

import { SVG } from '@svgdotjs/svg.js';
console.log('SVG: ', SVG);
console.log('SVG(): ', SVG());

import jsonData from '../data.json' with { type: 'json' };
console.log('jsonData: ', jsonData);

export const AGE_IMAGES = ['archaic_age_icon.webp', 'classical_age_icon.webp', 'heroic_age_icon.webp', 'mythic_age_icon.webp'] as const;

export const BACKGROUND_AGE_RECT_OPACITY  = 0.3;
export const BACKGROUND_AGE_RECT_FILLCOLOR = '#514f4c';

export const CARET_NAME_FONT_COLOR = '#f0eaea'

let tree;
let data = {};
let civs = {};
let connections;
export let parentConnections;
let connectionpoints;
export const focusedNodeId: {id: number | null} = {id: null};


export function getAgeNumber(row) {
    return 1;
}

const wrapperDiv = document.getElementById('wrapper');
console.log('wrapperDiv: ', wrapperDiv);
const bodyElement = document.body;
bodyElement.style.height = '100%';

export function displayData() {
    console.log('displayData called!!');
    // Reset containers
    const root = document.getElementById('root');
    if (root) {
        document.getElementById('techtree').removeChild(root);
    }

    tree = getDefaultTree();
    connections = getConnections();
    parentConnections = new Map();
    connections.forEach(([parent, child]) => {
        if (!parentConnections.has(child)) {
            parentConnections.set(child, []);
        }
        parentConnections.get(child).push(parent);
    });
    connectionpoints = getConnectionPoints(tree);

    function hideHelp() {
        focusedNodeId.id = null;
        const helptext = document.getElementById('helptext');
        helptext.style.display = 'none';
        resetHighlightPath();

        const helptext_SP = document.getElementById('helptext_SP');
        helptext_SP.style.display = 'none';

        console.log('hideHelp called!!!');
    }

    function displayHelp(caretId) {
        const helptext_SP = document.getElementById('helptext_SP');
        helptext_SP.style.display = 'none';

        console.log('displayHelp Called!');
        focusedNodeId.id = caretId;
        let helptextContent = document.getElementById('helptext__content');
        let overaly = SVG(`#${caretId}_overlay`);
        let name = overaly.data('name');
        console.log('iii name (from overlay - getHelpText): ', name);
        let id = overaly.data('id');
        let caret = overaly.data('caret');
        let type = overaly.data('type');
        helptextContent.innerHTML = getHelpText(name, id.replace('unit_', '').replace('building_', '').replace('tech_',''));
        positionHelptext(caret);
        resetHighlightPath();
    }

    // tree.width is set by tree.UpdatePositions in getDefaultTree 

    const draw = SVG().addTo('#techtree').id('root').size(tree.width, tree.height) //tree.width * 10;
        .click((e) => {
            if (e.target instanceof SVGElement && e.target.id === 'root') { // ** need to test this change **
                hideHelp();
            }
        });

    let techTree = document.getElementById('techtree');
    let rootEl = document.getElementById('root');

    console.log('techTree: ', techTree);
    console.log('techTree.offsetHeight: ', techTree.offsetHeight);
    console.log('techTree.clientHeight: ', techTree.clientHeight);

    console.log('rootEl.clientHeight: ', rootEl.clientHeight);

    rootEl.style.height = String(techTree.clientHeight);
    console.log('rootEl.clientHeight: ', rootEl.clientHeight);
    console.log('typeof(techTree.clientHeight): ', typeof(techTree.clientHeight));
    tree.height = techTree.clientHeight;


    console.log('tree: ', tree);

    document.getElementById('techtree').onclick = (e) => {
        if (e.target instanceof SVGElement && e.target.id === 'techtree') {
            hideHelp();
        }
    };

    const windowHeight = window.innerHeight;
    console.log('vBv windowHeight: ', windowHeight);
    
    console.log('vBv tree.element_offset_size_factor:', tree.element_offset_size_factor);
    console.log('vBv tree.element_offset Before: ', tree.element_offset);
    
    console.log('vBv tree.element_offset After: ', tree.element_offset);
    console.log('vBv tree.element_offset After After: ', tree.element_offset);

    console.log('vBv tree.lanes: ', tree.lanes);
    const caretHeight = tree.lanes[0].rows.archaic_2[0].height;
    console.log('vBv caretHeight: ', caretHeight);

    const caretHeightFromMethod = tree.getDefaultCaretHeight();

    console.log('vBv caretHeightFromMethod: ', caretHeightFromMethod);

    const numRowsArchaic = 2;
    const numRowsClassical = 2;
    const numsRowsHeroic = 3;
    const numsRowsMythic = 2;


    const archaicAgeSecetionHeight = numRowsArchaic * caretHeightFromMethod + numRowsArchaic * tree.element_offset;
    const classicalAgeSectionHeight = numRowsClassical * caretHeightFromMethod + numRowsArchaic * tree.element_offset;
    const heroicAgeSectionHeight = numsRowsHeroic * caretHeightFromMethod + numsRowsHeroic * tree.element_offset;
    const mythicAgeSectionHeight = numsRowsMythic * caretHeightFromMethod + numsRowsMythic * tree.element_offset;

    const totalHeightCalced = archaicAgeSecetionHeight + classicalAgeSectionHeight + heroicAgeSectionHeight + mythicAgeSectionHeight;

    console.log('vBv archaicAgeSecetionHeight: ', archaicAgeSecetionHeight);
    console.log('vBv classicalAgeSecetionHeight: ', classicalAgeSectionHeight);
    console.log('vBv heroicAgeSecetionHeight: ', heroicAgeSectionHeight);
    console.log('vBv mythicAgeSecetionHeight: ', mythicAgeSectionHeight);
    console.log('vBv totalHeightCalced: ', totalHeightCalced);
    console.log('vBv window.innerHeight: ', window.innerHeight);

    const BACKGROUND_AGE_RECT_OPACITY  = 0.3;
    const BACKGROUND_AGE_RECT_FILLCOLOR = '#514f4c';

    // Draw Age Row Highlighters
    let row_height = tree.height / 4;
    let row_height2 = tree.height * 2 / 9;
    let row_height3 = tree.height * 3 / 9;
    console.log('tree.width (draw-age-row)', tree.width);

    console.log('vBv tree.element_offset: ', tree.element_offset);
    
    draw.rect(tree.width, archaicAgeSecetionHeight).attr({fill: BACKGROUND_AGE_RECT_FILLCOLOR, opacity: BACKGROUND_AGE_RECT_OPACITY}).click(hideHelp);
    draw.rect(tree.width, heroicAgeSectionHeight).attr({fill: BACKGROUND_AGE_RECT_FILLCOLOR, opacity: BACKGROUND_AGE_RECT_OPACITY}).y(mythicAgeSectionHeight * 2);

    // Add Age Icons
    let icon_height = Math.min(row_height / 2, 112);
    let icon_width = 112;
    let vertical_spacing_1_4 = (row_height2 - icon_height) / 2 - 10; // -10
    let vertical_spacing_2 = (row_height2 - icon_height) / 2 - 25;
    let vertical_spacing_3 = (row_height3 - icon_height) / 3 - 25; // -10, NEED TO REVISE AND REFACTOR THIS
    let margin_left = 20;
    let image_urls = AGE_IMAGES;
    const AGE_NAMES = ['Archaic Age', 'Classical Age', 'Heroic Age', 'Mythic Age'] as const;
    let vert_spacing_list = [vertical_spacing_1_4, vertical_spacing_2, vertical_spacing_3, vertical_spacing_1_4];
    for (let i = 0; i < image_urls.length; i++) {
        let age_image_group = draw.group().click(hideHelp);
        let age_image = age_image_group.image('img/ages/' + image_urls[i])
            .size(icon_width, icon_height)
            .x(margin_left)
            .y(row_height * i + vert_spacing_list[i]); //vertical_spacing

        age_image_group
            .text(AGE_NAMES[i])
            .font({size: 16, weight: 'bold'})
            .attr({fill: CARET_NAME_FONT_COLOR, opacity: 0.95,}) /* Text-anchor: middle does not work */
            .cx(icon_width / 2 + margin_left)
            .y(age_image.attr('y') + age_image.attr('height') + 5);

    }

    const connectionGroup = draw.group().attr({id: 'connection_lines'});
    for (let connection of connections) {
        let from = connectionpoints.get(connection[0]);
        let to = connectionpoints.get(connection[1]);
        try {
            let intermediate_height = from.y + (tree.element_height * 2 / 3);
            connectionGroup.polyline([from.x, from.y, from.x, intermediate_height, to.x, intermediate_height, to.x, to.y])
                .attr({id: `connection_${connection[0]}_${connection[1]}`})
                .addClass('connection')
                .click(hideHelp);
        }
        catch (error) {
            console.log('An error has occurred:', error);
            console.log('connection: ', connection);
            console.log('connection[0]: ', connection[0]);
            console.log('connection[1]: ', connection[1]);
            console.log('to:', to);
            console.log('from: ', from);
            console.log('connectionpoints: ', connectionpoints);
            
        }
    }

    for (let lane of tree.lanes) {
        draw.rect(lane.width + 10, tree.height)
            .attr({fill: '#ffeeaa', 'opacity': 0, class: lane.caretIds().map((id) => `lane-with-${id}`)})
            .move(lane.x - 10, lane.y)
            .click(hideHelp);
        for (let r of Object.keys(lane.rows)) {
            let row = lane.rows[r];
            const ageNumber = getAgeNumber(r);
            for (let caret of row) {
                if (caret.type === CARET_TYPES.BLANK) {
                    const item = draw.group().attr({id: caret.id}).addClass('blank-anti-node');
                    const rect = item.rect(caret.width, caret.height).attr({
                        fill: caret.type.colour,
                        opacity: caret.type.opacity,
                        id: caret.id,
                    }).move(caret.x, caret.y);
                } else {
                    const item = draw.group().attr({id: caret.id}).addClass('node');
                    console.log('caret.width: ', caret.width, 'caret.height: ', caret.height);
                    const rect = item.rect(caret.width, caret.height).attr({
                        fill: caret.type.colour || caret.type.colour,
                        id: `${caret.id}_bg`
                    }).move(caret.x, caret.y);
                    console.log('!$! caret: ', caret)
                    console.log('!$! caret.name: ', caret.name)
                    let name = formatName(caret.name);
                    console.log('!$! name: ', name)
            
                    const text = item.text(name.toString())
                        .font({size: 9, weight: 'bold'})
                        .attr({fill: CARET_NAME_FONT_COLOR, opacity: 0.95, 'text-anchor': 'middle', id: caret.id + '_text'})
                        .cx(caret.x + caret.width / 2)
                        .y(caret.y + caret.height / 1.5);
                    const image_placeholder = item.rect(caret.width * 0.6, caret.height * 0.6)
                        .attr({fill: '#ffffff', opacity: 0.5, id: caret.id + '_imgph'})
                        .move(caret.x + caret.width * 0.2, caret.y);
                    const prefix = 'img/';
                    const image = item.image(prefix + imagePrefix(caret.id) + '.webp')
                        .size(caret.width * 0.6, caret.height * 0.6)
                        .attr({id: caret.id + '_img'})
                        .move(caret.x + caret.width * 0.2, caret.y);
                    const rect_disabled_gray = item.rect(caret.width, caret.height).attr({
                        fill: '#000',
                        opacity: 0.2,
                        id: `${caret.id}_disabled_gray`
                    }).move(caret.x, caret.y);
                    
                    const overlaytrigger = item.rect(caret.width, caret.height)
                        .attr({id: caret.id + '_overlay'})
                        .addClass('node__overlay')
                        .move(caret.x, caret.y)
                        .data({'type': caret.type.type, 'caret': caret, 'name': caret.name, 'id': caret.id}) 
                        .mouseover(function () {
                            highlightPath(caret.id);
                        })
                        .mouseout(function () {
                            resetHighlightPath(); 
                        })
                        .click(function () {
                            if (focusedNodeId.id === caret.id) {
                                hideHelp();
                            } else {
                                displayHelp(caret.id);
                            }
                        });                    
                }
                
            }
        }
    }

    function imagePrefix(name) {
        return name.replace('_copy', '')
            .replace('building_', 'buildings/')
            .replace('unit_', 'units/')
            .replace('tech_', 'techs/')
            .replace('major_god_', 'major_gods/')
            .replace('minor_god_', 'minor_gods/')
            .replace('god_power_', 'god_powers/');
    }

    function highlightPath(caretId) {
        recurse(caretId);

        function recurse(caretId) {
            console.log('RECURSE caretID: ', caretId, `# + careId: ${'# CaretId'}`);
            SVG('#' + caretId).addClass('is-highlight');

            const parentIds = parentConnections.get(caretId);
            console.log('parentIds: ', parentIds, ' for caretID: ', caretId);
            if (!parentIds) return;

            for (let parentId of parentIds) {
                const line = SVG(`#connection_${parentId}_${caretId}`);
                if (line) {
                    line.front().addClass('is-highlight');
                }
                recurse(parentId);
            }
        }
    }

    function unhighlightPath(): void {
        const previosulyHighlightedArray = Array.from(document.getElementsByClassName('is-highlight'));
        for (let i = 0; i < previosulyHighlightedArray.length; i++) {
            previosulyHighlightedArray[i].classList.remove('is-highlight');
        }
    }

    function resetHighlightPath() {
        unhighlightPath();
        if (focusedNodeId.id) {
            highlightPath(focusedNodeId.id);
        }
    }
    console.log('tree: ', tree);
    console.log('MainTechTree tree.offsets: ', tree.offsets);
    console.log(' parentConnections:', parentConnections);
}

export function removeDecimals(str: string): string {
    console.log('str - removeDecimals: ', str);
    try {
        if (!str.includes('.')) {
            return str;
        }
        let splitStr = str.split('.')
        let rightSide = splitStr[1];
        if (splitStr[1].length > 1 && splitStr[1][1] !== '0') {
            return splitStr[0] + '.' + splitStr[1][0] + splitStr[1][1];
        } else if (splitStr[1][0] !== '0') {
            return splitStr[0] + '.' + splitStr[1][0];
        } else {
            return splitStr[0];
        }
    } catch (error) {
        return str;
    }
}

export function convertDecimalToPercentage(str: string): string {
    return removeDecimals(String(Number(str) * 100));
}

function formatEffectText(targetText: string): string {
            if (targetText === '' || targetText === undefined) {
                return undefined;
            }
            if (targetText === 'AbstractArcher') {
                return 'Ranged Soldier';
            }
            targetText = targetText.replace('Abstract', '').replace('LineUpgraded', '').replace('Damagebonus', 'Damage Bonus').replace('LogicalTypeHealableHero', 'Hero');
            let indicesOfCapitals = []
            let newTargetText = '';
            for (let i = 0; i < targetText.length; i++) {
                console.log('R!R i: ', i , 'targetText[i]:', targetText[i])
                if (/^\p{Lu}$/u.test(targetText[i]) && i != 0) {
                    indicesOfCapitals.push(i);
                    console.log('R!R regex find Capital entered');
                }
                console.log(`R!R regex ${targetText} indicesOfCapitals:`, indicesOfCapitals);
                newTargetText = targetText;
                
            }
            for (let i = 0; i < indicesOfCapitals.length; i++) {
                    newTargetText = newTargetText.slice(0, indicesOfCapitals[i] + i) + ' ' + newTargetText.slice(indicesOfCapitals[i] + i);
                }
            return newTargetText;
        }

export function getAttackStats(Attack_List, stat_str, i) {

    if (Attack_List[i].Attack_Type === 'AutoGather' || Attack_List[i].Attack_Type === 'Pickup' || Attack_List[i].Attack_Type === 'DropOff' || Attack_List[i].Attack_Type === 'DevoteMinor' || Attack_List[i].Attack_Type === 'DevoteMajor' || Attack_List[i].Attack_Type === 'Build' || Attack_List[i].Attack_Type === 'Repair' || Attack_List[i].Attack_Type === 'IdleDamageBonus' || Attack_List[i].Attack_Type === 'AreaHeal' || Attack_List[i].Attack_Type === 'JumpAttackStealth') {
        return stat_str;
    }

    if (i === 0) {
        stat_str += '<hr>';
    }
    if (Attack_List && typeof Attack_List[i].Attack_Type === 'string') {
        stat_str += `<span class="stat attack_type" title="${Attack_List[i].Attack_Type} Attack_List">${formatEffectText(Attack_List[i].Attack_Type)}</span>`;
    } else if (Attack_List && Attack_List[i].Attack_Type instanceof Object && Object.hasOwn(Attack_List[i].Attack_Type, '#text')) {
        stat_str += `<span class="stat attack_type" title="${Attack_List[i].Attack_Type['#text']} Attack_List">${formatEffectText(Attack_List[i].Attack_Type['#text'])}</span>`;
    }

    if (Attack_List[i].Recharge_Time || Attack_List[i].Auxrecharge_Time) {
        if (Attack_List[i].Recharge_Time) {
            stat_str += `  -  <span class="stat recharge_time" title="${removeDecimals(Attack_List[i].Recharge_Time)} recharge_time">${removeDecimals(Attack_List[i].Recharge_Time)}s </span>`;
        }

        if (Attack_List[i].Auxrecharge_Time) {
            stat_str += `  -  <span class="stat recharge_time" title="${removeDecimals(Attack_List[i].Auxrecharge_Time)} recharge_time">${removeDecimals(Attack_List[i].Auxrecharge_Time)}s </span>`;
        }
    }
    stat_str += '<br>';

    if (Attack_List) {
        if (Attack_List[i].Hack_Damage) {
            stat_str += `<span class="stat hack_damage" title="${removeDecimals(Attack_List[i].Hack_Damage)} hack_damage">${removeDecimals(Attack_List[i].Hack_Damage)}, </span>`;
        }

        if (Attack_List[i].Pierce_Damage) {
            stat_str += `<span class="stat pierce_damage" title="${removeDecimals(Attack_List[i].Pierce_Damage)} pierce_damage">${removeDecimals(Attack_List[i].Pierce_Damage)}, </span>`;
        } 

        if (Attack_List[i].Crush_Damage) {
            stat_str += `<span class="stat crush_damage" title="${removeDecimals(Attack_List[i].Crush_Damage)} crush_damage">${removeDecimals(Attack_List[i].Crush_Damage)}, </span>`;
        }

        if (Attack_List[i].Divine_Damage) {
            console.log('Divine Damage entered: ', Attack_List[i].Divine_Damage);
            stat_str += `<span class="stat divine_damage" title="${removeDecimals(Attack_List[i].Divine_Damage)} divine_damage">${removeDecimals(Attack_List[i].Divine_Damage)}, </span>`;
        }

        if (Attack_List[i].Rate_of_fire) {
            stat_str += `<span class="stat rate_of_fire" title="${removeDecimals(Attack_List[i].Rate_of_fire)} rate_of_fire">${removeDecimals(Attack_List[i].Rate_of_fire)}, </span>`;
        }

        if (Attack_List[i].Range && Attack_List[i].Min_Range) {
            stat_str += `<span class="stat range" title="${removeDecimals(Attack_List[i].Range)} range (${removeDecimals(Attack_List[i].Min_Range)} min range) ">${removeDecimals(Attack_List[i].Range)} (${removeDecimals(Attack_List[i].Min_Range)}), </span>`;
        } else if (Attack_List[i].Range) {
            stat_str += `<span class="stat range" title="${removeDecimals(Attack_List[i].Range)} range">${removeDecimals(Attack_List[i].Range)}, </span>`;
        }

        for (const key of Object.keys(Attack_List[i])) {
            if (key.includes('Bonus_Multiplier_vs_')) {
                const bonus_target_str_key = key.replace('Bonus_Multiplier_vs_', '');
                const bonus_target_class_suffix = key.replace('Bonus_Multiplier_vs_', '').replace('Abstract', '').toLowerCase();
                const multiplier_value = Attack_List[i][key];
                stat_str += `<span class="stat bonus_multiplier_${bonus_target_class_suffix}" title="${removeDecimals(multiplier_value)}${BONUS_MULTIPLIER_DISPLAY_STR[bonus_target_str_key]}">${removeDecimals(multiplier_value)}x, </span>`;
            }
        }
    }
    stat_str += '<hr>';

    return stat_str;
}

export function getHelpText(name, id) { 
    const unit_data = jsonData[id.replace('_SP', '')]; 
    
    console.log("!S! unit_data.Schema_Type: ", unit_data.Schema_Type);

    let cost_str = '';
    const cost_heading = '• Cost: ';
    let stat_str = '';
    const stats_heading = '• Stats: ';

    let descriptionText = '';
    let descriptionTextBR = '';

    if (unit_data && unit_data.Schema_Type == 'TI') {
        // Food > Wood > Gold > Favor > Pop > Training Time
        if (unit_data.Food_Cost || unit_data.Wood_Cost || unit_data.Gold_Cost || unit_data.Favor_Cost) {
            if (unit_data.Food_Cost) {
                cost_str += `<span class="cost food" title="${unit_data.Food_Cost} Food">${unit_data.Food_Cost}</span> `;
            }
            
            if (unit_data.Wood_Cost) {
                cost_str += `<span class="cost wood" title="${unit_data.Wood_Cost} Wood">${unit_data.Wood_Cost}</span> `;
            }

            if (unit_data.Gold_Cost) {
                cost_str += `<span class="cost gold" title="${unit_data.Gold_Cost} Gold">${unit_data.Gold_Cost}</span> `;
            }

            if (unit_data.Favor_Cost) {
                cost_str += `<span class="cost favor" title="${unit_data.Favor_Cost} Favor">${unit_data.Favor_Cost}</span> `;
            }

            if (unit_data.Pop_Cost) {
                cost_str += `<span class="cost pop" title="${unit_data.Pop_Cost} Pop">${unit_data.Pop_Cost}</span> `;
            }

            if (unit_data.Training_Time) {
                cost_str += `<span class="cost training_time" title="${unit_data.Training_Time} Training_time">${unit_data.Training_Time}</span> `;
            }

            // Stats

            if (unit_data.Hitpoints) {
                stat_str += `<span class="stat hitpoints" title="${unit_data.Hitpoints} Hitpoints"> ${unit_data.Hitpoints}, </span>`;
            }

            if (unit_data.Hack_Armor) {
                stat_str += `<span class="stat hack_armor" title="${unit_data.Hack_Armor} Hack_Armor"> ${unit_data.Hack_Armor}%, </span>`;
            }

            if (unit_data.Pierce_Armor) {
                stat_str += `<span class="stat pierce_armor" title="${unit_data.Pierce_Armor} Pierce_Armor">${unit_data.Pierce_Armor}%, </span>`;
            }

            if (unit_data.Crush_Armor) {
                stat_str += `<span class="stat crush_armor" title="${unit_data.Crush_Armor} Crush_Armor">${unit_data.Crush_Armor}%, </span>`;
            }

            if (unit_data.Velocity && unit_data.Type === 'unit') {
                stat_str += `<span class="stat velocity" title="${unit_data.Velocity} Velocity">${unit_data.Velocity}, </span>`;
            }

            if (unit_data.Attack_Type) {
                stat_str += `<span class="stat attack_type" title="${unit_data.Attack_Type} Attack_Type">${unit_data.Attack_Type}, </span>`;
            }

            if (unit_data.Hack_Damage) {
                stat_str += `<span class="stat hack_damage" title="${unit_data.Hack_Damage} hack_damage">${unit_data.Hack_Damage}, </span>`;
            }

            if (unit_data.Pierce_Damage) {
                stat_str += `<span class="stat pierce_damage" title="${unit_data.Pierce_Damage} pierce_damage">${unit_data.Pierce_Damage}, </span>`;
            }

            if (unit_data.Divine_Damage) {
                stat_str += `<span class="stat divine_damage" title="${unit_data.Divine_Damage} divine_damage">${unit_data.Divine_Damage}, </span>`;
            }

            if (unit_data.Crush_Damage) {
                stat_str += `<span class="stat crush_damage" title="${unit_data.Crush_Damage} crush_damage">${unit_data.Crush_Damage}, </span>`;
            }

            if (unit_data.Rate_of_fire) {
                stat_str += `<span class="stat rate_of_fire" title="${unit_data.Rate_of_fire} rate_of_fire">${unit_data.Rate_of_fire}, </span>`;
            }

            if (unit_data.Bonus_Multiplier) {

                let bonus_multiplier_str = unit_data.Bonus_Multiplier;
                let bonus_multiplier_str_list = bonus_multiplier_str.split(':');
                bonus_multiplier_str_list = bonus_multiplier_str_list.map(word => word.split(','));
                let bonus_multiplier_word_list = [];
                for (let i = 0; i < bonus_multiplier_str_list.length; i++) {
                    bonus_multiplier_word_list.push(...bonus_multiplier_str_list[i]);
                }
                bonus_multiplier_word_list = bonus_multiplier_word_list.map(word => word.trim());

                for (let i = 0; i < bonus_multiplier_word_list.length; i = i + 2) {
                let multiplier_value;
                try {
                    multiplier_value = bonus_multiplier_word_list[i + 1];
                    if (multiplier_value[multiplier_value.length - 1] === '0') {multiplier_value = multiplier_value.slice(0, -1)};
                    if (multiplier_value[multiplier_value.length - 1] === '0') {multiplier_value = multiplier_value.slice(0, -2)};
                } catch (e) {
                    console.error(`Caught an error: ${e}`);
                }
                stat_str += `<span class="stat ${BONUS_MULTIPLIER_CLASSES[bonus_multiplier_word_list[i]]}" title="${multiplier_value}${BONUS_MULTIPLIER_DISPLAY_STR[bonus_multiplier_word_list[i]]}">${multiplier_value}x, </span>`;
                }
            }
        }

        console.log('unit_data.Type: ', unit_data.Type)
        descriptionText = unit_data.Description;
        descriptionTextBR = '';
        if (descriptionText) {
            let descriptionTextOGLength = descriptionText.length; 
            let lastIndex = 0
            for (let i = 0; i < descriptionTextOGLength; i++) {
                console.log(`descptionText[${i}]: `, descriptionText[i]);
                if(descriptionText[i] === '•') {
                    descriptionTextBR += descriptionText.slice(lastIndex, i) + '<br>' + '•';
                    lastIndex = i + 1;
                }
            }
            descriptionTextBR += descriptionText.slice(lastIndex);
            descriptionTextBR = descriptionTextBR.replace("<br>", "").replace("«", "");
            if (descriptionTextBR[0] !== '•') {
                descriptionTextBR = '• ' + descriptionTextBR;
            }
            console.log('descriptionText: ', descriptionText);
            console.log('descptionTextBR: ', descriptionTextBR);
        }
    }

    if (unit_data && unit_data.Schema_Type == 'GD') {
        // Food > Wood > Gold > Favor > Pop > Training Time
        if (unit_data.Food_Cost || unit_data.Wood_Cost || unit_data.Gold_Cost || unit_data.Favor_Cost || unit_data.Type === "building") {
            if (unit_data.Food_Cost) {
                cost_str += `<span class="cost food" title="${removeDecimals(unit_data.Food_Cost)} Food">${removeDecimals(unit_data.Food_Cost)}</span> `;
            }
            
            if (unit_data.Wood_Cost) {
                cost_str += `<span class="cost wood" title="${removeDecimals(unit_data.Wood_Cost)} Wood">${removeDecimals(unit_data.Wood_Cost)}</span> `;
            }

            if (unit_data.Gold_Cost) {
                cost_str += `<span class="cost gold" title="${removeDecimals(unit_data.Gold_Cost)} Gold">${removeDecimals(unit_data.Gold_Cost)}</span> `;
            }

            if (unit_data.Favor_Cost) {
                cost_str += `<span class="cost favor" title="${removeDecimals(unit_data.Favor_Cost)} Favor">${removeDecimals(unit_data.Favor_Cost)}</span> `;
            }

            if (unit_data.Pop_Cost) {
                cost_str += `<span class="cost pop" title="${unit_data.Pop_Cost} Pop">${unit_data.Pop_Cost}</span> `;
            }

            if (unit_data.Training_Time) {
                cost_str += `<span class="cost training_time" title="${removeDecimals(unit_data.Training_Time)}s Training_time">${removeDecimals(unit_data.Training_Time)}s</span> `;
            }

            if (unit_data.Buildpoints) {
                cost_str += `<span class="cost training_time" title="${removeDecimals(unit_data.Buildpoints)}s Buildpoints">${removeDecimals(unit_data.Buildpoints)}s</span>`
            }

            // Stats

            if (unit_data.Hitpoints) {
                stat_str += `<span class="stat hitpoints" title="${removeDecimals(unit_data.Hitpoints)} Hitpoints"> ${removeDecimals(unit_data.Hitpoints)}, </span>`;
            }

            if (unit_data.Hack_Armor) {
                stat_str += `<span class="stat hack_armor" title="${convertDecimalToPercentage(unit_data.Hack_Armor)} Hack_Armor"> ${convertDecimalToPercentage(unit_data.Hack_Armor)}%, </span>`;
            }

            if (unit_data.Pierce_Armor) {
                stat_str += `<span class="stat pierce_armor" title="${convertDecimalToPercentage(unit_data.Pierce_Armor)} Pierce_Armor">${convertDecimalToPercentage(unit_data.Pierce_Armor)}%, </span>`;
            }

            if (unit_data.Crush_Armor) {
                stat_str += `<span class="stat crush_armor" title="${convertDecimalToPercentage(unit_data.Crush_Armor)} Crush_Armor">${convertDecimalToPercentage(unit_data.Crush_Armor)}%, </span>`;
            }

            if (unit_data.Velocity && unit_data.Type === 'unit') {
                stat_str += `<span class="stat velocity" title="${removeDecimals(unit_data.Velocity)} Velocity">${removeDecimals(unit_data.Velocity)}, </span>`;
            }

            const skipProtoActionDisplay = ['sentry tower', 'temple', 'dock']

            // remove autoheal for tc for now as it should be locked behind a tech
            if (unit_data.Attack_List && unit_data.Name === 'town center') {
                stat_str = getAttackStats(unit_data.Attack_List, stat_str, 0);

            } else if (unit_data.Attack_List && !skipProtoActionDisplay.includes(unit_data.Name)) {
                for(let i = 0; i < unit_data.Attack_List.length; i++) {
                    stat_str = getAttackStats(unit_data.Attack_List, stat_str, i);
                }
            }
        }

        console.log('unit_data.Type: ', unit_data.Type);
        console.log('!T! unit_data: ', unit_data);
        descriptionText = unit_data.Description;
        descriptionTextBR = `• ${unit_data.LR.replace('\\n', '<br>• ')}`;

        if (unit_data.Type === 'tech' && unit_data.effects) {
            for (const effect of unit_data.effects) {
                // console.log()
                //CALL_OF_LYKAION_OVERRIDE2 || 
                // herbal medicine, reincarnation, abundance, scortching feathers ,pious sacrifice - might need custom implimentation for it's overrride str
                if (effect.tooltipid && effect.tooltipid.includes('OVERRIDE')) {
                    descriptionTextBR += `<br>• ${unit_data[effect.tooltipid]}`;
                    continue;
                }

                // if (effect.tooltipid && effect.tooltipid === 'TECH_EFFECT_OVERRIDE1') {
                //     descriptionTextBR = `<br>• ${unit_data[effect.tooltipid]}`;
                //     continue;
                // }

                // if (effect.tooltipid && effect.tooltipid === 'TECH_EFFECT_OVERRIDE2') {
                //     descriptionTextBR = `<br>• ${unit_data[effect.tooltipid]}`;
                //     continue;
                // }

                if (effect.type === 'Data' && effect.subtype === 'Damage') {
                    if (effect.action === 'JumpAttackStealth') {
                        descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: Jump Attack ${effect.subtype} +${Math.round((Number(effect.amount) - 1) * 100)}%`;
                    }
                    if (effect.relativity === 'BasePercent') {
                        descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: ${effect.subtype}: +${Math.round((Number(effect.amount) - 1) * 100)}%`;
                    }
                    if (effect.relativity === 'Absolute') {
                        descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: ${effect.subtype}: +${effect.amount} ${effect.damagetype} Damage`;
                    }

                }

                if (effect.type === 'Data' && effect.subtype === 'ArmorVulnerability') {
                   descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: Vulnerability to ${effect.armortype} attacks ${Math.round((Number(effect.amount)) * 100)}%`;
                }

                if (effect.type === 'Data' && effect.subtype === 'MaximumVelocity') {
                    descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: Speed +${Math.round((Number(effect.amount) - 1) * 100)}%`;
                }

                if (effect.type === 'Data' && effect.subtype === 'Hitpoints') {
                    descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: Hitpoints +${Math.round((Number(effect.amount) - 1) * 100)}%`;
                }

                // for Godi, (Hero) is missing in effect.target.text
                // other subtype; 'enables' might be missing/incorrect
                if (effect.type === 'Data' && effect.subtype === 'Enable') { // spoils of war
                    if (effect.system === 'BountyResourceEarning') {
                        descriptionTextBR += `<br> ${unit_data["TECH_EFFECT_OVERRIDE"]}`;    
                    } else {
                        descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)} enabled`;
                    } 
                }

                if (effect.type === 'Data' && effect.subtype === 'DamageArea') {
                    descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: Adds ${effect.amount} to ${formatEffectText(effect.action)} ${formatEffectText(effect.subtype)}`;
                }

                // remove - 'Non Convertable'
                if (effect.type === 'Data' && effect.subtype === 'WorkRate') {
                    if (effect.target.text === 'EconomicUpgraded') {
                        descriptionTextBR += `<br>• Villager: ${formatEffectText(effect.action)} Work Rate for ${formatEffectText(effect.unittype)}: +${Math.round((Number(effect.amount) - 1) * 100)}%`.replace('Non Convertable ', '');
                    } else if (effect.target.text === 'Miko') {
                        descriptionTextBR += `<br>• Miko (hero): Gather Work Rate for Shrine +${Math.round((Number(effect.amount) - 1) * 100)}%`;
                    } else if (effect.action === 'DevoteMinor') {
                        descriptionTextBR += `<br>• Settler: Devote Work for Favor +15%`;
                    } else if (effect.action === 'AutoGatherFavor') {
                        descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: Auto Gather Favor Work Rate for Favor +${Math.round((Number(effect.amount)- 1) * 100)}% `;
                    
                    } else {
                        descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: Adds ${effect.amount} to ${formatEffectText(effect.action)} Work Rate for ${formatEffectText(effect.unittype)}`;
                        // descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: ${formatEffectText(effect.action)} Work Rate for ${formatEffectText(effect.unittype)}: +${Math.round(1 - (Number(effect.amount)) * 100)}%`;
                    }  
                }

                if (effect.type === 'Data' && effect.subtype == 'MaximumRange') {
                    descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: Adds ${effect.amount} to ${formatEffectText(effect.action)} ${formatEffectText(effect.subtype)}`;
                }

                if (effect.type === 'Data' && effect.subtype == 'cost' || effect.subtype === 'Cost') {
                    if (effect.subtype === 'cost') {
                        descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: ${formatEffectText(effect.resource)} cost -${Math.round((1 - Number(effect.amount)) * 100)}%`;
                    } else if(unit_data.Name === 'frontline heroics') {
                        if (effect.target.type === 'techType') {
                            descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: ${effect.resource} cost - ${Math.round((1 - Number(effect.amount)) * 100)}%`;
                        } 
                    } else if(unit_data.Name === "rheia's gift") {
                        descriptionTextBR = `<br>• ${unit_data.LR} <br>• All technologies: Favor cost -100%`;  
                    } else {
                        descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: ${effect.resource} cost - ${Math.round((1 - Number(effect.amount)) * 100)}%`;
                    }
                    
                }

                if (effect.type === 'Data' && effect.subtype == 'GathererLimit') {
                    descriptionTextBR += `<br>• Villager ${formatEffectText(effect.subtype)} from ${effect.target.text} set to ${effect.amount}`;
                }

                if (effect.type === 'Data' && effect.subtype == 'OnHitEffectStatModify') {
                    if (effect.modifytype === 'ArmorSpecific') {
                        descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: Armor (${effect.dmgtype}) boost rate for ${formatEffectText(effect.action)} +${Math.round(Number(effect.amount) * 100)}%`;
                    } else {
                        descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: ${effect.modifytype} boost rate for ${formatEffectText(effect.action)} +${Math.round(Number(effect.amount) * 100)}%`;
                    }    
                }

                if (effect.type === 'Data' && effect.subtype == 'LOS') {
                    if (effect.relativity === 'Absolute') {
                        descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: Adds ${effect.amount} LOS`;
                    }
                    if (effect.relativity === 'BasePercent') {
                        descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: LOS +${Math.round((Number(effect.amount) - 1) * 100)}%`;
                    }
                }

                if (effect.type === 'Data' && effect.subtype === 'Damagebonus') {
                    if (effect.relativity === 'Absolute') {
                        descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: Adds ${formatEffectText(effect.subtype)} against ${formatEffectText(effect.unittype)} +${(Number(effect.amount))}x (${Number(effect.amount) * 100}%)`;
                    } else { //effect.relativity === 'BasePercent' 
                        descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: Adds ${formatEffectText(effect.subtype)} against ${formatEffectText(effect.unittype)} +${Math.round(((Number(effect.amount)) - 1) * 100)}%`;
                    }
                }
                
                // if (effect.type === 'Data' && effect.subtype === 'Damagebonus') {
                //     descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: ${formatEffectText(effect.action)} ${formatEffectText(effect.subtype)} against ${formatEffectText(effect.unittype)} +${Math.round((Number(effect.amount) -1) * 100)}%`;
                // }

                if (effect.type === 'Data', effect.subtype === 'TrainPoints') {
                    descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: Train Time -${Math.round((1 - Number(effect.amount)) * 100)}%`;
                }

                if (effect.type === 'Data' && effect.subtype === 'UnitRegenRate') {
                    descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: Adds ${formatEffectText(effect.amount)} to Regeneration Rate`;
                }

                // Need to get tooltipid/STR_TECH_PANS_PIONEERS_OVERRIDE from str table for these
                if (effect.type === 'Data' && effect.subtype === 'ActionEnable') {
                    descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: Enables ${formatEffectText(effect.action)}`;
                }

                if (effect.type === 'Data' && effect.subtype === 'GodPowerCost') {
                    descriptionTextBR += `<br>• ${formatEffectText(effect.target.type)}: God Power cost -${Math.round(((1 -Number(effect.amount)) * 100))}%`;
                }

                if (effect.type == 'Data' && effect.subtype === 'OnHitEffect') {
                    if (effect.effecttype === 'Lifesteal') {
                        descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: ${formatEffectText(effect.effecttype)} for ${Math.round(Number(effect.amount) * 100)}% of damage dealt against a ${formatEffectText(effect.targettype)}`;  
                    }

                    if (effect.effecttype === 'Snare') {
                        descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: ${formatEffectText(effect.action)} ensnares all to ${Number(effect.amount) * 100}% of their speed for ${effect.duration} seconds.`;
                    }

                    if (effect.effecttype === 'DamageOverTime') {
                        descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)} Add ${effect.amount} Divine damage to ${formatEffectText(effect.action)} toward ${effect.targettype} for ${effect.duration} seconds`;
                    }  
                } 

                if (effect.type === 'Data' && effect.subtype === 'RateOfFire') {
                    descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)} ${formatEffectText(effect.action)} ${formatEffectText(effect.subtype)} +${Math.round((1 - Number(effect.amount)) * 100)}%`;
                }

                if (effect.type === 'Data' && effect.subtype === 'BountyResourceEarningMultiplier') {
                    descriptionTextBR += `<br>• ${formatEffectText(effect.target.type)}: Adds +${Math.round(effect.amount * 100)}% to ${effect.resourcetype} Military Bounty earning reward`; 
                }

                if (effect.type === 'Data' && effect.subtype === 'ResourceReturn') {
                    if (effect.target.text === 'AbstractFarm') { //MAGUEY_CULTIVATION 
                    descriptionTextBR += `<br>• ${formatEffectText(effect.target.text).replace('Abstract', '')}: Resources returned on construction: ${removeDecimals(effect.amount)} ${effect.resource}`;
                    } else {
                        descriptionTextBR += `<br>• ${formatEffectText(effect.target.text).replace('Abstract', '')}: Resources returned on death: ${removeDecimals(effect.amount)} ${effect.resource}`;
                    }
                }

                if (effect.type === 'Data' && effect.subtype === 'MaximumContained') {
                    if (effect.target.text === 'AbstractTransportShip') {
                        descriptionTextBR += `<br>• Transport Ship: Adds ${removeDecimals(effect.amount)} to Garrison Capacity`;
                    } else if (effect.target.text === 'AbstractArcherShip') {
                        descriptionTextBR += `<br>• Arrow Ship: Adds ${removeDecimals(effect.amount)} to Garrison Capacity`;
                    }
                }

                if (effect.type === 'Data' && effect.subtype === 'NumberProjectiles') {
                    descriptionTextBR += `<br>• ${effect.target.text}: Adds ${effect.amount} to ${formatEffectText(effect.action)} ${formatEffectText(effect.subtype)}`;
                }

                if (effect.type === 'Data' && effect.subtype === 'BuildingWorkRate') {
                    if (unit_data.Name === 'ydalir') {
                        descriptionTextBR += `<br>• Hill Forts: Training and Research Work Rate +${Math.round((Number(effect.amount) - 1)* 100)}%`;

                    } else {
                        descriptionTextBR += `<br>• ${effect.target.text}s: Training and Research Work Rate +${Math.round((Number(effect.amount) - 1)* 100)}%`;
                    }
                }

                if (effect.type === 'Data' && effect.subtype === 'RespawnTrainActive') {
                    if (unit_data.Name === 'eternal haunting') {
                        descriptionTextBR += `<br>• Revenant Shinigami: Adds 1 Vengeful Shinigami spawn upon death at Temple.`;
                    }
                }

                if (effect.type === 'Data' && effect.subtype === 'FullCapacityMultiplier') {
                    descriptionTextBR += `<br>• ${formatEffectText(effect.target.text)}: +${Math.round((Number(effect.amount) - 1) * 100)}% full capacity bonus for ${formatEffectText(effect.action)}`;
                }

                if (effect.type === 'Data' && effect.subtype === 'BountyResourceEarningReward') {
                    descriptionTextBR += `<br>• ${formatEffectText(effect.target.type)}: Add ${effect.amount} ${effect.resourcetype} to ${formatEffectText(effect.unittype)} Bounty earning reward`;
                }

                
                

                
                
                // need to fix
                // • Villager: Gather Work Rate for Gold Resource: +-109%%%

                //ModifySpawn 
                // need a more detailed custom implimentation for this one
                // if (effect.type == 'Data' && effect.subtype === 'ModifySpawn') {

                // }

                //Need to add:
                                   // RespawnTrainActive  //Projectile //ModifyReplacement //ShieldPoints //Lifespan //GodPower //ResourceReturnRate //Flag //ReturnResourcesOnConstruction //WorkRateSpecific //BuildLimit //OnHitEffectActive //BountyResourceEarningMultiplier //ProtoUnitFlag //OnDamageModify //CostBuildingTechs //RechargeTime //AuxRechargeTime //ResourceReturn //ResearchRate //Resource //PopulationCapAddition //OnHitEffectProbability //Trackrating //ModifyRate //
                //Added:
                       //RateOfFire // OnHitEffect //GodPowerCost //ActionEnable //UnitRegenRate // TrainPoints // Damagebonus //WorkRate // MaximumRange //GathererLimit // cost  // OnHitEffectStatModify // LOS 

                // NEED to revists for custom implementation
                //ModifySpawn
            }
            // for omen of malinalco - doesn't work, need to fix
            console.log('descriptionTextBR: ', descriptionTextBR);
            // descriptionTextBR = descriptionTextBR.replace(/\\n/g, '<br>');
            descriptionTextBR = descriptionTextBR.replaceAll('\\n', '<br>');
        }
    }
        if (!unit_data.Food_Cost && !unit_data.Wood_Cost && !unit_data.Gold_Cost && !unit_data.Favor_Cost && unit_data.Buildpoints) {
            cost_str = `Free, ${`<span class="cost training_time" title="${removeDecimals(unit_data.Buildpoints)}s Buildpoints">${removeDecimals(unit_data.Buildpoints)}s</span>`}`;
        }    

        if (unit_data.Type === "tech" && cost_str === '') {
            return `<p>${formatName(unit_data.Name)}</p><p>${descriptionTextBR}</p>`;
        }

        if (unit_data.Type === "tech" && cost_str !== '') {
            return `<p>${formatName(unit_data.Name)}</p><p>${cost_heading}${cost_str}</p><p>${descriptionTextBR}</p>`;
        }

        if (unit_data.Type === "unit" || unit_data.Type === "building") {
            return `<p>${formatName(unit_data.Name)}</p><p>${cost_heading}${cost_str}</p><p>• ${stat_str}</p><p>${descriptionTextBR}</p>`;
        }

        if (unit_data.Type === "minor_god") {
            return `<p>${formatName(unit_data.Name)}</p>• ${unit_data.LR}`;
        }

        if (unit_data.Type === "god_power") {
            if (unit_data.Display_Name === "obsidian mirror"){
                const base_favor_cost = `<span class="cost favor" title="Same as god power copied} Favor">Same as god power copied</span>`
                const recast_favor_cost = `<span class="cost favor" title="Same as god power copied">Same as god power copied</span>`
                return `${formatName(name)} <br>• ${unit_data.LR} <br>• cooldown time: ${removeDecimals(unit_data.cooldown_time)}s <br>• Recast Cost:  ${base_favor_cost} (+${recast_favor_cost} per additional recast)`;
            }
            const base_favor_cost = `<span class="cost favor" title="${removeDecimals(unit_data.cost)} Favor">${removeDecimals(unit_data.cost)}</span>`
            const recast_favor_cost = `<span class="cost favor" title="${removeDecimals(unit_data.repeatcost)} Favor">${removeDecimals(unit_data.repeatcost)}</span>`
            return `${formatName(name)} <br>• ${unit_data.LR} <br>• cooldown time: ${removeDecimals(unit_data.cooldown_time)}s <br>• Recast Cost:  ${base_favor_cost} ${unit_data.repeatcost ? `(+${recast_favor_cost} per additional recast)`: ''}`; 
            // cost_str += `<span class="cost favor" title="${removeDecimals(unit_data.Favor_Cost)} Favor">${removeDecimals(unit_data.Favor_Cost)}</span> `;
        }

        if (unit_data.Type === "bushido_god_blessing") {
            return `${formatName(name)}<br>• ${unit_data.LR}`;
        }

            

    return `Default: ${formatName(name)}, ${id} <br> !! NEED PROPER DETAILS IMPLEMENTATION !!`; // ${unit_data.cost}
}

function getAdvancedStats(name, id, type) {
    return 'ADVANCED STATS TEST';

    // let entitytype = getEntityType(type);
    // const items = id.split('_', 1);
    // id = id.substring(items[0].length + 1);
    // let meta = data.data[entitytype][id];
    // let text = ''
    // if (meta !== undefined) {
    //     text += arrayIfDefinedAndNonEmpty(meta.Attacks, '<h3>Attacks</h3>');
    //     text += arrayIfDefinedAndNonEmpty(meta.Armours, '<h3>Armours</h3>');
    // } else {
    //     console.error('No metadata found for ' + name);
    // }
    // return text;
}

// function styleXRefBadges(name, id, type) {
//     for (let civ of Object.keys(data.civ_names)) {
//         let xRefImage = document.getElementById(`xRef__badge__${civ}`);
//         let found = false;
//         // Make sure this civ exists
//         if (civs[civ]) {
//             if (type === 'UNIT' || type === 'UNIQUEUNIT') {
//                 if (civs[civ].units.map((item) => `unit_${item.id}`).includes(id)) {
//                     found = true;
//                 } else if (`unit_${civs[civ]?.unique?.castleAgeUniqueUnit}` === id || `unit_${civs[civ]?.unique?.imperialAgeUniqueUnit}` === id) {
//                     found = true;
//                 }
//             } else if (type === 'TECHNOLOGY') {
//                 if (civs[civ].techs.map((item) => `tech_${item.id}`).includes(id)) {
//                     found = true;
//                 } else if (`tech_${civs[civ]?.unique?.castleAgeUniqueTech}` === id || `tech_${civs[civ]?.unique?.imperialAgeUniqueTech}` === id) {
//                     found = true;
//                 }
//             } else if (type === 'BUILDING') {
//                 if (civs[civ].buildings.map((item) => `building_${item.id}`).includes(id)) {
//                     found = true;
//                 }
//             }
//         }
//         if (found) {
//             xRefImage.style.opacity = '1.0';
//         } else {
//             xRefImage.style.opacity = '0.2';
//         }
//     }
// }

function positionHelptext(caret) {
    const helptext = document.getElementById('helptext');
    helptext.style.display = 'block';
    positionHelptextBelow(caret, helptext)
    || positionHelptextAbove(caret, helptext)
    || positionHelptextToLeftOrRight(caret, helptext);

    console.log('window.getComputedStyle(helptext).position: ', window.getComputedStyle(helptext).position);
    console.log('window.getComputedStyle("techtree").position: ', window.getComputedStyle(document.getElementById('techtree')).position);
}

function positionHelptextBelow(caret, helptext) {
    let top = caret.y + caret.height + document.getElementById('root').getBoundingClientRect().top;
    let helpbox = helptext.getBoundingClientRect();
    if (top + helpbox.height > tree.height) {
        return false;
    }

    let destX = caret.x - helpbox.width;
    let techtree = document.getElementById('techtree');
    if (destX < 0 || destX - techtree.scrollLeft < 0) {
        destX = techtree.scrollLeft;
    }
    helptext.style.top = top + 'px';
    helptext.style.left = destX + 'px';
    return true;
}

function positionHelptextAbove(caret, helptext) {
    let helpbox = helptext.getBoundingClientRect();
    let top = caret.y - helpbox.height + document.getElementById('root').getBoundingClientRect().top;
    if (top < 0) {
        return false;
    }

    let destX = caret.x - helpbox.width;
    let techtree = document.getElementById('techtree');
    if (destX < 0 || destX - techtree.scrollLeft < 0) {
        destX = techtree.scrollLeft;
    }
    helptext.style.top = top + 'px';
    helptext.style.left = destX + 'px';
    return true;
}

function positionHelptextToLeftOrRight(caret, helptext) {
    let helpbox = helptext.getBoundingClientRect();
    let top = 0;
    let destX = caret.x - helpbox.width;
    let techtree = document.getElementById('techtree');
    if (destX < 0 || destX - techtree.scrollLeft < 0) {
        destX = caret.x + caret.width;
    }
    helptext.style.top = top + 'px';
    helptext.style.left = destX + 'px';
}


setTimeout(displayData, 50);
// console.log('tree: ', tree);
console.log('window.innerHeight: ', window.innerHeight);
console.log('window.innerWidth: ', window.innerWidth);

//26616px

// console.log('tree: ', tree);
// console.log('tree.offsetHeight: ', tree.offsetHeight);
// console.log('tree.clientHeight: ', tree.clientHeight);

// let techTree = document.getElementById('techtree');
// console.log('techTree: ', techTree);
// console.log('techTree.offsetHeight: ', techTree.offsetHeight);
// console.log('techTree.clientHeight: ', techTree.clientHeight);

// tree.height = techTree.clientHeight;

// console.log('tree: ', tree);
// console.log('tree.offsetHeight: ', tree.offsetHeight);
// console.log('tree.clientHeight: ', tree.clientHeight);

// function sum(a, b) {
//     return a + b;
// }

// // export {sum};
// module.exports = sum;


