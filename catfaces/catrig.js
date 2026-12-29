/* 앱과 같은 순서로 그림 조각을 겹쳐 움직이는 고양이를 만든다. catRig(요소, {top,hat,glasses,hold,neck,face,brushing}) */
function catRig(el, look) {
  var P = 'img/av/', over = { berry: 1, astro: 1 };
  function im(f, c) { return '<img src="' + P + f + '.svg" alt="" class="' + (c || '') + '" draggable="false">'; }
  var top = look.top, neck = look.neck === undefined ? 'scarf' : look.neck;
  el.className = el.className.replace(/\s*rig\b|\s*brushing\b/g, '') + ' rig' + (look.brushing ? ' brushing' : '');
  el.innerHTML = im('mascot_tail', 'tail') + im('body') + (top ? im('top_' + top) : '') + (neck ? im('neck_' + neck) : '') +
    '<div class="head">' + im('mascot_head') + im(look.face ? 'face_' + look.face : 'mascot_eyes', 'eyes') + im('mascot_eyes_shut', 'shut') +
    (look.glasses ? im('glasses_' + look.glasses) : '') + (look.hat ? im('hat_' + look.hat) : '') + (over[top] ? im('top_' + top + '_over') : '') + '</div>' +
    (neck === 'scarf' ? im('neck_scarf_bow') : '') + '<div class="arm">' + (look.hold ? im('hold_' + look.hold) : '') + im('paw') + '</div>';
}
