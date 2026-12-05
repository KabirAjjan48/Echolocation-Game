<?xml version='1.0' encoding='UTF-8'?>
<tileset version="1.10" tiledversion="1.10.2" name="larchrow_dungeon" tilewidth="16" tileheight="16" tilecount="368" columns="16">
  <image source="../Tilesheets/larchrow_dungeon_16x16.png" width="256" height="368" />
  <tile id="0" type="floor">
    <properties>
      <property name="name" value="floor_dungeon_0" />
      <property name="group" value="floor_dungeon_0" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="1" type="floor">
    <properties>
      <property name="name" value="floor_dungeon_1" />
      <property name="group" value="floor_dungeon_1" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="2" type="floor">
    <properties>
      <property name="name" value="floor_dungeon_2" />
      <property name="group" value="floor_dungeon_2" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="3" type="floor">
    <properties>
      <property name="name" value="floor_dungeon_3" />
      <property name="group" value="floor_dungeon_3" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="4" type="floor">
    <properties>
      <property name="name" value="floor_brick_0" />
      <property name="group" value="floor_brick_0" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="5" type="floor">
    <properties>
      <property name="name" value="floor_brick_1" />
      <property name="group" value="floor_brick_1" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="6" type="floor">
    <properties>
      <property name="name" value="floor_crypt_0" />
      <property name="group" value="floor_crypt_0" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="7" type="floor">
    <properties>
      <property name="name" value="floor_crypt_1" />
      <property name="group" value="floor_crypt_1" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="8" type="floor">
    <properties>
      <property name="name" value="floor_castle_0" />
      <property name="group" value="floor_castle_0" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="9" type="floor">
    <properties>
      <property name="name" value="floor_castle_1" />
      <property name="group" value="floor_castle_1" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="10" type="floor">
    <properties>
      <property name="name" value="floor_rubble" />
      <property name="group" value="floor_rubble" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="11" type="floor">
    <properties>
      <property name="name" value="floor_grate" />
      <property name="group" value="floor_grate" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="12" type="floor">
    <properties>
      <property name="name" value="floor_drain" />
      <property name="group" value="floor_drain" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="16" type="wall_cap">
    <properties>
      <property name="name" value="cap_dungeon_01" />
      <property name="group" value="cap_dungeon_01" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="17" type="wall_cap">
    <properties>
      <property name="name" value="cap_dungeon_02" />
      <property name="group" value="cap_dungeon_02" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="0" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="18" type="wall_cap">
    <properties>
      <property name="name" value="cap_dungeon_03" />
      <property name="group" value="cap_dungeon_03" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="8" />
    </objectgroup>
  </tile>
  <tile id="19" type="wall_cap">
    <properties>
      <property name="name" value="cap_dungeon_04" />
      <property name="group" value="cap_dungeon_04" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="20" type="wall_cap">
    <properties>
      <property name="name" value="cap_dungeon_05" />
      <property name="group" value="cap_dungeon_05" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="8" height="16" />
    </objectgroup>
  </tile>
  <tile id="21" type="wall_cap">
    <properties>
      <property name="name" value="cap_dungeon_06" />
      <property name="group" value="cap_dungeon_06" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="0" width="8" height="8" />
      <object id="2" x="0" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="22" type="wall_cap">
    <properties>
      <property name="name" value="cap_dungeon_07" />
      <property name="group" value="cap_dungeon_07" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="8" />
      <object id="2" x="0" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="23" type="wall_cap">
    <properties>
      <property name="name" value="cap_dungeon_08" />
      <property name="group" value="cap_dungeon_08" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="24" type="wall_cap">
    <properties>
      <property name="name" value="cap_dungeon_09" />
      <property name="group" value="cap_dungeon_09" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="8" height="8" />
      <object id="2" x="8" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="25" type="wall_cap">
    <properties>
      <property name="name" value="cap_dungeon_10" />
      <property name="group" value="cap_dungeon_10" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="0" width="8" height="16" />
    </objectgroup>
  </tile>
  <tile id="26" type="wall_cap">
    <properties>
      <property name="name" value="cap_dungeon_11" />
      <property name="group" value="cap_dungeon_11" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="8" />
      <object id="2" x="8" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="27" type="wall_cap">
    <properties>
      <property name="name" value="cap_dungeon_12" />
      <property name="group" value="cap_dungeon_12" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="8" width="16" height="8" />
    </objectgroup>
  </tile>
  <tile id="28" type="wall_cap">
    <properties>
      <property name="name" value="cap_dungeon_13" />
      <property name="group" value="cap_dungeon_13" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="8" height="8" />
      <object id="2" x="0" y="8" width="16" height="8" />
    </objectgroup>
  </tile>
  <tile id="29" type="wall_cap">
    <properties>
      <property name="name" value="cap_dungeon_14" />
      <property name="group" value="cap_dungeon_14" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="0" width="8" height="8" />
      <object id="2" x="0" y="8" width="16" height="8" />
    </objectgroup>
  </tile>
  <tile id="30" type="wall_cap">
    <properties>
      <property name="name" value="cap_dungeon_15" />
      <property name="group" value="cap_dungeon_15" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="32" type="wall_cap">
    <properties>
      <property name="name" value="cap_crypt_01" />
      <property name="group" value="cap_crypt_01" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="33" type="wall_cap">
    <properties>
      <property name="name" value="cap_crypt_02" />
      <property name="group" value="cap_crypt_02" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="0" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="34" type="wall_cap">
    <properties>
      <property name="name" value="cap_crypt_03" />
      <property name="group" value="cap_crypt_03" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="8" />
    </objectgroup>
  </tile>
  <tile id="35" type="wall_cap">
    <properties>
      <property name="name" value="cap_crypt_04" />
      <property name="group" value="cap_crypt_04" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="36" type="wall_cap">
    <properties>
      <property name="name" value="cap_crypt_05" />
      <property name="group" value="cap_crypt_05" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="8" height="16" />
    </objectgroup>
  </tile>
  <tile id="37" type="wall_cap">
    <properties>
      <property name="name" value="cap_crypt_06" />
      <property name="group" value="cap_crypt_06" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="0" width="8" height="8" />
      <object id="2" x="0" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="38" type="wall_cap">
    <properties>
      <property name="name" value="cap_crypt_07" />
      <property name="group" value="cap_crypt_07" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="8" />
      <object id="2" x="0" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="39" type="wall_cap">
    <properties>
      <property name="name" value="cap_crypt_08" />
      <property name="group" value="cap_crypt_08" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="40" type="wall_cap">
    <properties>
      <property name="name" value="cap_crypt_09" />
      <property name="group" value="cap_crypt_09" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="8" height="8" />
      <object id="2" x="8" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="41" type="wall_cap">
    <properties>
      <property name="name" value="cap_crypt_10" />
      <property name="group" value="cap_crypt_10" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="0" width="8" height="16" />
    </objectgroup>
  </tile>
  <tile id="42" type="wall_cap">
    <properties>
      <property name="name" value="cap_crypt_11" />
      <property name="group" value="cap_crypt_11" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="8" />
      <object id="2" x="8" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="43" type="wall_cap">
    <properties>
      <property name="name" value="cap_crypt_12" />
      <property name="group" value="cap_crypt_12" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="8" width="16" height="8" />
    </objectgroup>
  </tile>
  <tile id="44" type="wall_cap">
    <properties>
      <property name="name" value="cap_crypt_13" />
      <property name="group" value="cap_crypt_13" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="8" height="8" />
      <object id="2" x="0" y="8" width="16" height="8" />
    </objectgroup>
  </tile>
  <tile id="45" type="wall_cap">
    <properties>
      <property name="name" value="cap_crypt_14" />
      <property name="group" value="cap_crypt_14" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="0" width="8" height="8" />
      <object id="2" x="0" y="8" width="16" height="8" />
    </objectgroup>
  </tile>
  <tile id="46" type="wall_cap">
    <properties>
      <property name="name" value="cap_crypt_15" />
      <property name="group" value="cap_crypt_15" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="48" type="wall_face">
    <properties>
      <property name="name" value="wall_dungeon_upper" />
      <property name="group" value="wall_dungeon" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="49" type="wall_face">
    <properties>
      <property name="name" value="wall_dungeon_door_top" />
      <property name="group" value="wall_dungeon" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="50" type="wall_face">
    <properties>
      <property name="name" value="wall_dungeon_gate_top" />
      <property name="group" value="wall_dungeon" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="51" type="wall_face">
    <properties>
      <property name="name" value="wall_dungeon_window_top" />
      <property name="group" value="wall_dungeon" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="52" type="wall_face">
    <properties>
      <property name="name" value="wall_dungeon_upper_b" />
      <property name="group" value="wall_dungeon" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="53" type="wall_face">
    <properties>
      <property name="name" value="wall_dungeon_arch_top" />
      <property name="group" value="wall_dungeon" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="54" type="wall_face">
    <properties>
      <property name="name" value="wall_mossy_upper" />
      <property name="group" value="wall_mossy" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="55" type="wall_face">
    <properties>
      <property name="name" value="wall_mossy_door_top" />
      <property name="group" value="wall_mossy" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="56" type="wall_face">
    <properties>
      <property name="name" value="wall_mossy_gate_top" />
      <property name="group" value="wall_mossy" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="57" type="wall_face">
    <properties>
      <property name="name" value="wall_mossy_window_top" />
      <property name="group" value="wall_mossy" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="58" type="wall_face">
    <properties>
      <property name="name" value="wall_mossy_upper_b" />
      <property name="group" value="wall_mossy" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="59" type="wall_face">
    <properties>
      <property name="name" value="wall_mossy_arch_top" />
      <property name="group" value="wall_mossy" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="60" type="wall_face">
    <properties>
      <property name="name" value="boss_door_00" />
      <property name="group" value="boss_door" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="61" type="wall_face">
    <properties>
      <property name="name" value="boss_door_01" />
      <property name="group" value="boss_door" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="64" type="wall_face">
    <properties>
      <property name="name" value="wall_dungeon" />
      <property name="group" value="wall_dungeon" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="65" type="wall_face">
    <properties>
      <property name="name" value="wall_dungeon_door" />
      <property name="group" value="wall_dungeon" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="66" type="wall_face">
    <properties>
      <property name="name" value="wall_dungeon_gate" />
      <property name="group" value="wall_dungeon" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="67" type="wall_face">
    <properties>
      <property name="name" value="wall_dungeon_window" />
      <property name="group" value="wall_dungeon" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="68" type="wall_face">
    <properties>
      <property name="name" value="wall_dungeon_b" />
      <property name="group" value="wall_dungeon" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="69" type="wall_face">
    <properties>
      <property name="name" value="wall_dungeon_arch" />
      <property name="group" value="wall_dungeon" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="70" type="wall_face">
    <properties>
      <property name="name" value="wall_mossy" />
      <property name="group" value="wall_mossy" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="71" type="wall_face">
    <properties>
      <property name="name" value="wall_mossy_door" />
      <property name="group" value="wall_mossy" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="72" type="wall_face">
    <properties>
      <property name="name" value="wall_mossy_gate" />
      <property name="group" value="wall_mossy" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="73" type="wall_face">
    <properties>
      <property name="name" value="wall_mossy_window" />
      <property name="group" value="wall_mossy" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="74" type="wall_face">
    <properties>
      <property name="name" value="wall_mossy_b" />
      <property name="group" value="wall_mossy" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="75" type="wall_face">
    <properties>
      <property name="name" value="wall_mossy_arch" />
      <property name="group" value="wall_mossy" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="76" type="wall_face">
    <properties>
      <property name="name" value="boss_door_10" />
      <property name="group" value="boss_door" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="77" type="wall_face">
    <properties>
      <property name="name" value="boss_door_11" />
      <property name="group" value="boss_door" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="80" type="wall_face">
    <properties>
      <property name="name" value="wall_crypt_upper" />
      <property name="group" value="wall_crypt" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="81" type="wall_face">
    <properties>
      <property name="name" value="wall_crypt_door_top" />
      <property name="group" value="wall_crypt" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="82" type="wall_face">
    <properties>
      <property name="name" value="wall_crypt_gate_top" />
      <property name="group" value="wall_crypt" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="83" type="wall_face">
    <properties>
      <property name="name" value="wall_crypt_window_top" />
      <property name="group" value="wall_crypt" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="84" type="wall_face">
    <properties>
      <property name="name" value="wall_crypt_upper_b" />
      <property name="group" value="wall_crypt" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="85" type="wall_face">
    <properties>
      <property name="name" value="wall_crypt_arch_top" />
      <property name="group" value="wall_crypt" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="86" type="wall_face">
    <properties>
      <property name="name" value="wall_castle_upper" />
      <property name="group" value="wall_castle" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="87" type="wall_face">
    <properties>
      <property name="name" value="wall_castle_door_top" />
      <property name="group" value="wall_castle" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="88" type="wall_face">
    <properties>
      <property name="name" value="wall_castle_gate_top" />
      <property name="group" value="wall_castle" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="89" type="wall_face">
    <properties>
      <property name="name" value="wall_castle_window_top" />
      <property name="group" value="wall_castle" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="90" type="wall_face">
    <properties>
      <property name="name" value="wall_castle_upper_b" />
      <property name="group" value="wall_castle" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="91" type="wall_face">
    <properties>
      <property name="name" value="wall_castle_arch_top" />
      <property name="group" value="wall_castle" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="96" type="wall_face">
    <properties>
      <property name="name" value="wall_crypt" />
      <property name="group" value="wall_crypt" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="97" type="wall_face">
    <properties>
      <property name="name" value="wall_crypt_door" />
      <property name="group" value="wall_crypt" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="98" type="wall_face">
    <properties>
      <property name="name" value="wall_crypt_gate" />
      <property name="group" value="wall_crypt" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="99" type="wall_face">
    <properties>
      <property name="name" value="wall_crypt_window" />
      <property name="group" value="wall_crypt" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="100" type="wall_face">
    <properties>
      <property name="name" value="wall_crypt_b" />
      <property name="group" value="wall_crypt" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="101" type="wall_face">
    <properties>
      <property name="name" value="wall_crypt_arch" />
      <property name="group" value="wall_crypt" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="102" type="wall_face">
    <properties>
      <property name="name" value="wall_castle" />
      <property name="group" value="wall_castle" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="103" type="wall_face">
    <properties>
      <property name="name" value="wall_castle_door" />
      <property name="group" value="wall_castle" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="104" type="wall_face">
    <properties>
      <property name="name" value="wall_castle_gate" />
      <property name="group" value="wall_castle" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="105" type="wall_face">
    <properties>
      <property name="name" value="wall_castle_window" />
      <property name="group" value="wall_castle" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="106" type="wall_face">
    <properties>
      <property name="name" value="wall_castle_b" />
      <property name="group" value="wall_castle" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="107" type="wall_face">
    <properties>
      <property name="name" value="wall_castle_arch" />
      <property name="group" value="wall_castle" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="112" type="pool">
    <properties>
      <property name="name" value="pool_water_01" />
      <property name="group" value="pool_water_01" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="113" type="pool">
    <properties>
      <property name="name" value="pool_water_02" />
      <property name="group" value="pool_water_02" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="0" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="114" type="pool">
    <properties>
      <property name="name" value="pool_water_03" />
      <property name="group" value="pool_water_03" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="8" />
    </objectgroup>
  </tile>
  <tile id="115" type="pool">
    <properties>
      <property name="name" value="pool_water_04" />
      <property name="group" value="pool_water_04" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="116" type="pool">
    <properties>
      <property name="name" value="pool_water_05" />
      <property name="group" value="pool_water_05" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="8" height="16" />
    </objectgroup>
  </tile>
  <tile id="117" type="pool">
    <properties>
      <property name="name" value="pool_water_06" />
      <property name="group" value="pool_water_06" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="0" width="8" height="8" />
      <object id="2" x="0" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="118" type="pool">
    <properties>
      <property name="name" value="pool_water_07" />
      <property name="group" value="pool_water_07" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="8" />
      <object id="2" x="0" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="119" type="pool">
    <properties>
      <property name="name" value="pool_water_08" />
      <property name="group" value="pool_water_08" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="120" type="pool">
    <properties>
      <property name="name" value="pool_water_09" />
      <property name="group" value="pool_water_09" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="8" height="8" />
      <object id="2" x="8" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="121" type="pool">
    <properties>
      <property name="name" value="pool_water_10" />
      <property name="group" value="pool_water_10" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="0" width="8" height="16" />
    </objectgroup>
  </tile>
  <tile id="122" type="pool">
    <properties>
      <property name="name" value="pool_water_11" />
      <property name="group" value="pool_water_11" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="8" />
      <object id="2" x="8" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="123" type="pool">
    <properties>
      <property name="name" value="pool_water_12" />
      <property name="group" value="pool_water_12" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="8" width="16" height="8" />
    </objectgroup>
  </tile>
  <tile id="124" type="pool">
    <properties>
      <property name="name" value="pool_water_13" />
      <property name="group" value="pool_water_13" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="8" height="8" />
      <object id="2" x="0" y="8" width="16" height="8" />
    </objectgroup>
  </tile>
  <tile id="125" type="pool">
    <properties>
      <property name="name" value="pool_water_14" />
      <property name="group" value="pool_water_14" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="0" width="8" height="8" />
      <object id="2" x="0" y="8" width="16" height="8" />
    </objectgroup>
  </tile>
  <tile id="126" type="pool">
    <properties>
      <property name="name" value="pool_water_15" />
      <property name="group" value="pool_water_15" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
    <animation>
      <frame tileid="126" duration="420" />
      <frame tileid="127" duration="420" />
    </animation>
  </tile>
  <tile id="127" type="pool">
    <properties>
      <property name="name" value="pool_water_15_f1" />
      <property name="group" value="pool_water_15" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="128" type="pool">
    <properties>
      <property name="name" value="pool_acid_01" />
      <property name="group" value="pool_acid_01" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="129" type="pool">
    <properties>
      <property name="name" value="pool_acid_02" />
      <property name="group" value="pool_acid_02" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="0" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="130" type="pool">
    <properties>
      <property name="name" value="pool_acid_03" />
      <property name="group" value="pool_acid_03" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="8" />
    </objectgroup>
  </tile>
  <tile id="131" type="pool">
    <properties>
      <property name="name" value="pool_acid_04" />
      <property name="group" value="pool_acid_04" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="132" type="pool">
    <properties>
      <property name="name" value="pool_acid_05" />
      <property name="group" value="pool_acid_05" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="8" height="16" />
    </objectgroup>
  </tile>
  <tile id="133" type="pool">
    <properties>
      <property name="name" value="pool_acid_06" />
      <property name="group" value="pool_acid_06" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="0" width="8" height="8" />
      <object id="2" x="0" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="134" type="pool">
    <properties>
      <property name="name" value="pool_acid_07" />
      <property name="group" value="pool_acid_07" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="8" />
      <object id="2" x="0" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="135" type="pool">
    <properties>
      <property name="name" value="pool_acid_08" />
      <property name="group" value="pool_acid_08" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="136" type="pool">
    <properties>
      <property name="name" value="pool_acid_09" />
      <property name="group" value="pool_acid_09" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="8" height="8" />
      <object id="2" x="8" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="137" type="pool">
    <properties>
      <property name="name" value="pool_acid_10" />
      <property name="group" value="pool_acid_10" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="0" width="8" height="16" />
    </objectgroup>
  </tile>
  <tile id="138" type="pool">
    <properties>
      <property name="name" value="pool_acid_11" />
      <property name="group" value="pool_acid_11" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="8" />
      <object id="2" x="8" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="139" type="pool">
    <properties>
      <property name="name" value="pool_acid_12" />
      <property name="group" value="pool_acid_12" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="8" width="16" height="8" />
    </objectgroup>
  </tile>
  <tile id="140" type="pool">
    <properties>
      <property name="name" value="pool_acid_13" />
      <property name="group" value="pool_acid_13" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="8" height="8" />
      <object id="2" x="0" y="8" width="16" height="8" />
    </objectgroup>
  </tile>
  <tile id="141" type="pool">
    <properties>
      <property name="name" value="pool_acid_14" />
      <property name="group" value="pool_acid_14" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="0" width="8" height="8" />
      <object id="2" x="0" y="8" width="16" height="8" />
    </objectgroup>
  </tile>
  <tile id="142" type="pool">
    <properties>
      <property name="name" value="pool_acid_15" />
      <property name="group" value="pool_acid_15" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
    <animation>
      <frame tileid="142" duration="380" />
      <frame tileid="143" duration="380" />
    </animation>
  </tile>
  <tile id="143" type="pool">
    <properties>
      <property name="name" value="pool_acid_15_f1" />
      <property name="group" value="pool_acid_15" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="144" type="pool">
    <properties>
      <property name="name" value="pool_lava_01" />
      <property name="group" value="pool_lava_01" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="145" type="pool">
    <properties>
      <property name="name" value="pool_lava_02" />
      <property name="group" value="pool_lava_02" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="0" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="146" type="pool">
    <properties>
      <property name="name" value="pool_lava_03" />
      <property name="group" value="pool_lava_03" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="8" />
    </objectgroup>
  </tile>
  <tile id="147" type="pool">
    <properties>
      <property name="name" value="pool_lava_04" />
      <property name="group" value="pool_lava_04" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="148" type="pool">
    <properties>
      <property name="name" value="pool_lava_05" />
      <property name="group" value="pool_lava_05" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="8" height="16" />
    </objectgroup>
  </tile>
  <tile id="149" type="pool">
    <properties>
      <property name="name" value="pool_lava_06" />
      <property name="group" value="pool_lava_06" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="0" width="8" height="8" />
      <object id="2" x="0" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="150" type="pool">
    <properties>
      <property name="name" value="pool_lava_07" />
      <property name="group" value="pool_lava_07" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="8" />
      <object id="2" x="0" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="151" type="pool">
    <properties>
      <property name="name" value="pool_lava_08" />
      <property name="group" value="pool_lava_08" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="152" type="pool">
    <properties>
      <property name="name" value="pool_lava_09" />
      <property name="group" value="pool_lava_09" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="8" height="8" />
      <object id="2" x="8" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="153" type="pool">
    <properties>
      <property name="name" value="pool_lava_10" />
      <property name="group" value="pool_lava_10" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="0" width="8" height="16" />
    </objectgroup>
  </tile>
  <tile id="154" type="pool">
    <properties>
      <property name="name" value="pool_lava_11" />
      <property name="group" value="pool_lava_11" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="8" />
      <object id="2" x="8" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="155" type="pool">
    <properties>
      <property name="name" value="pool_lava_12" />
      <property name="group" value="pool_lava_12" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="8" width="16" height="8" />
    </objectgroup>
  </tile>
  <tile id="156" type="pool">
    <properties>
      <property name="name" value="pool_lava_13" />
      <property name="group" value="pool_lava_13" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="8" height="8" />
      <object id="2" x="0" y="8" width="16" height="8" />
    </objectgroup>
  </tile>
  <tile id="157" type="pool">
    <properties>
      <property name="name" value="pool_lava_14" />
      <property name="group" value="pool_lava_14" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="0" width="8" height="8" />
      <object id="2" x="0" y="8" width="16" height="8" />
    </objectgroup>
  </tile>
  <tile id="158" type="pool">
    <properties>
      <property name="name" value="pool_lava_15" />
      <property name="group" value="pool_lava_15" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
    <animation>
      <frame tileid="158" duration="520" />
      <frame tileid="159" duration="520" />
    </animation>
  </tile>
  <tile id="159" type="pool">
    <properties>
      <property name="name" value="pool_lava_15_f1" />
      <property name="group" value="pool_lava_15" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="160" type="pool">
    <properties>
      <property name="name" value="chasm_01" />
      <property name="group" value="chasm_01" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="161" type="pool">
    <properties>
      <property name="name" value="chasm_02" />
      <property name="group" value="chasm_02" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="0" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="162" type="pool">
    <properties>
      <property name="name" value="chasm_03" />
      <property name="group" value="chasm_03" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="8" />
    </objectgroup>
  </tile>
  <tile id="163" type="pool">
    <properties>
      <property name="name" value="chasm_04" />
      <property name="group" value="chasm_04" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="164" type="pool">
    <properties>
      <property name="name" value="chasm_05" />
      <property name="group" value="chasm_05" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="8" height="16" />
    </objectgroup>
  </tile>
  <tile id="165" type="pool">
    <properties>
      <property name="name" value="chasm_06" />
      <property name="group" value="chasm_06" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="0" width="8" height="8" />
      <object id="2" x="0" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="166" type="pool">
    <properties>
      <property name="name" value="chasm_07" />
      <property name="group" value="chasm_07" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="8" />
      <object id="2" x="0" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="167" type="pool">
    <properties>
      <property name="name" value="chasm_08" />
      <property name="group" value="chasm_08" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="168" type="pool">
    <properties>
      <property name="name" value="chasm_09" />
      <property name="group" value="chasm_09" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="8" height="8" />
      <object id="2" x="8" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="169" type="pool">
    <properties>
      <property name="name" value="chasm_10" />
      <property name="group" value="chasm_10" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="0" width="8" height="16" />
    </objectgroup>
  </tile>
  <tile id="170" type="pool">
    <properties>
      <property name="name" value="chasm_11" />
      <property name="group" value="chasm_11" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="8" />
      <object id="2" x="8" y="8" width="8" height="8" />
    </objectgroup>
  </tile>
  <tile id="171" type="pool">
    <properties>
      <property name="name" value="chasm_12" />
      <property name="group" value="chasm_12" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="8" width="16" height="8" />
    </objectgroup>
  </tile>
  <tile id="172" type="pool">
    <properties>
      <property name="name" value="chasm_13" />
      <property name="group" value="chasm_13" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="8" height="8" />
      <object id="2" x="0" y="8" width="16" height="8" />
    </objectgroup>
  </tile>
  <tile id="173" type="pool">
    <properties>
      <property name="name" value="chasm_14" />
      <property name="group" value="chasm_14" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="8" y="0" width="8" height="8" />
      <object id="2" x="0" y="8" width="16" height="8" />
    </objectgroup>
  </tile>
  <tile id="174" type="pool">
    <properties>
      <property name="name" value="chasm_15" />
      <property name="group" value="chasm_15" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="175" type="bridge">
    <properties>
      <property name="name" value="bridge_v_top" />
      <property name="group" value="bridge_v" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="176" type="bridge">
    <properties>
      <property name="name" value="bridge_h_left" />
      <property name="group" value="bridge_h" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="177" type="bridge">
    <properties>
      <property name="name" value="bridge_h" />
      <property name="group" value="bridge_h" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="178" type="bridge">
    <properties>
      <property name="name" value="bridge_h_right" />
      <property name="group" value="bridge_h" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="191" type="bridge">
    <properties>
      <property name="name" value="bridge_v" />
      <property name="group" value="bridge_v" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="207" type="bridge">
    <properties>
      <property name="name" value="bridge_v_bottom" />
      <property name="group" value="bridge_v" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="208" type="trap">
    <properties>
      <property name="name" value="spikes" />
      <property name="group" value="spikes" />
      <property name="solid" type="bool" value="false" />
    </properties>
    <animation>
      <frame tileid="208" duration="160" />
      <frame tileid="209" duration="160" />
      <frame tileid="210" duration="160" />
      <frame tileid="211" duration="160" />
    </animation>
  </tile>
  <tile id="209" type="trap">
    <properties>
      <property name="name" value="spikes_f1" />
      <property name="group" value="spikes" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="210" type="trap">
    <properties>
      <property name="name" value="spikes_f2" />
      <property name="group" value="spikes" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="211" type="trap">
    <properties>
      <property name="name" value="spikes_f3" />
      <property name="group" value="spikes" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="212" type="trap">
    <properties>
      <property name="name" value="fire_vent" />
      <property name="group" value="fire_vent" />
      <property name="solid" type="bool" value="false" />
    </properties>
    <animation>
      <frame tileid="212" duration="140" />
      <frame tileid="213" duration="140" />
      <frame tileid="214" duration="140" />
    </animation>
  </tile>
  <tile id="213" type="trap">
    <properties>
      <property name="name" value="fire_vent_f1" />
      <property name="group" value="fire_vent" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="214" type="trap">
    <properties>
      <property name="name" value="fire_vent_f2" />
      <property name="group" value="fire_vent" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="215" type="trap">
    <properties>
      <property name="name" value="saw_trap" />
      <property name="group" value="saw_trap" />
      <property name="solid" type="bool" value="false" />
    </properties>
    <animation>
      <frame tileid="215" duration="90" />
      <frame tileid="216" duration="90" />
      <frame tileid="217" duration="90" />
    </animation>
  </tile>
  <tile id="216" type="trap">
    <properties>
      <property name="name" value="saw_trap_f1" />
      <property name="group" value="saw_trap" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="217" type="trap">
    <properties>
      <property name="name" value="saw_trap_f2" />
      <property name="group" value="saw_trap" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="218" type="trap">
    <properties>
      <property name="name" value="rune_trap" />
      <property name="group" value="rune_trap" />
      <property name="solid" type="bool" value="false" />
    </properties>
    <animation>
      <frame tileid="218" duration="200" />
      <frame tileid="219" duration="200" />
      <frame tileid="220" duration="200" />
    </animation>
  </tile>
  <tile id="219" type="trap">
    <properties>
      <property name="name" value="rune_trap_f1" />
      <property name="group" value="rune_trap" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="220" type="trap">
    <properties>
      <property name="name" value="rune_trap_f2" />
      <property name="group" value="rune_trap" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="221" type="trap">
    <properties>
      <property name="name" value="pressure_plate" />
      <property name="group" value="pressure_plate" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="222" type="trap">
    <properties>
      <property name="name" value="pressure_plate_down" />
      <property name="group" value="pressure_plate_down" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="223" type="lever">
    <properties>
      <property name="name" value="lever_left" />
      <property name="group" value="lever_left" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="2" y="1" width="11" height="15" />
    </objectgroup>
  </tile>
  <tile id="224" type="lever">
    <properties>
      <property name="name" value="lever_right" />
      <property name="group" value="lever_right" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="3" y="1" width="11" height="15" />
    </objectgroup>
  </tile>
  <tile id="225" type="wall_decor">
    <properties>
      <property name="name" value="wall_lever_up" />
      <property name="group" value="wall_lever_up" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="226" type="wall_decor">
    <properties>
      <property name="name" value="wall_lever_down" />
      <property name="group" value="wall_lever_down" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="227" type="wall_decor">
    <properties>
      <property name="name" value="wall_button" />
      <property name="group" value="wall_button" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="228" type="light">
    <properties>
      <property name="name" value="wall_torch" />
      <property name="group" value="wall_torch" />
      <property name="solid" type="bool" value="false" />
    </properties>
    <animation>
      <frame tileid="228" duration="150" />
      <frame tileid="229" duration="150" />
      <frame tileid="230" duration="150" />
    </animation>
  </tile>
  <tile id="229" type="light">
    <properties>
      <property name="name" value="wall_torch_f1" />
      <property name="group" value="wall_torch" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="230" type="light">
    <properties>
      <property name="name" value="wall_torch_f2" />
      <property name="group" value="wall_torch" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="231" type="light">
    <properties>
      <property name="name" value="brazier" />
      <property name="group" value="brazier" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="0" width="14" height="16" />
    </objectgroup>
    <animation>
      <frame tileid="231" duration="140" />
      <frame tileid="232" duration="140" />
      <frame tileid="233" duration="140" />
    </animation>
  </tile>
  <tile id="232" type="light">
    <properties>
      <property name="name" value="brazier_f1" />
      <property name="group" value="brazier" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="0" width="14" height="16" />
    </objectgroup>
  </tile>
  <tile id="233" type="light">
    <properties>
      <property name="name" value="brazier_f2" />
      <property name="group" value="brazier" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="0" width="14" height="16" />
    </objectgroup>
  </tile>
  <tile id="234" type="light">
    <properties>
      <property name="name" value="brazier_ghost" />
      <property name="group" value="brazier_ghost" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="0" width="14" height="16" />
    </objectgroup>
    <animation>
      <frame tileid="234" duration="160" />
      <frame tileid="235" duration="160" />
      <frame tileid="236" duration="160" />
    </animation>
  </tile>
  <tile id="235" type="light">
    <properties>
      <property name="name" value="brazier_ghost_f1" />
      <property name="group" value="brazier_ghost" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="0" width="14" height="16" />
    </objectgroup>
  </tile>
  <tile id="236" type="light">
    <properties>
      <property name="name" value="brazier_ghost_f2" />
      <property name="group" value="brazier_ghost" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="0" width="14" height="16" />
    </objectgroup>
  </tile>
  <tile id="237" type="light">
    <properties>
      <property name="name" value="candles" />
      <property name="group" value="candles" />
      <property name="solid" type="bool" value="false" />
    </properties>
    <animation>
      <frame tileid="237" duration="180" />
      <frame tileid="238" duration="180" />
      <frame tileid="239" duration="180" />
    </animation>
  </tile>
  <tile id="238" type="light">
    <properties>
      <property name="name" value="candles_f1" />
      <property name="group" value="candles" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="239" type="light">
    <properties>
      <property name="name" value="candles_f2" />
      <property name="group" value="candles" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="240" type="light">
    <properties>
      <property name="name" value="skull_candle" />
      <property name="group" value="skull_candle" />
      <property name="solid" type="bool" value="false" />
    </properties>
    <animation>
      <frame tileid="240" duration="180" />
      <frame tileid="241" duration="180" />
      <frame tileid="242" duration="180" />
    </animation>
  </tile>
  <tile id="241" type="light">
    <properties>
      <property name="name" value="skull_candle_f1" />
      <property name="group" value="skull_candle" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="242" type="light">
    <properties>
      <property name="name" value="skull_candle_f2" />
      <property name="group" value="skull_candle" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="243" type="chest">
    <properties>
      <property name="name" value="chest_wood" />
      <property name="group" value="chest_wood" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="1" width="14" height="14" />
    </objectgroup>
  </tile>
  <tile id="244" type="chest">
    <properties>
      <property name="name" value="chest_wood_open" />
      <property name="group" value="chest_wood_open" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="0" width="14" height="15" />
    </objectgroup>
  </tile>
  <tile id="245" type="chest">
    <properties>
      <property name="name" value="chest_iron" />
      <property name="group" value="chest_iron" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="1" width="14" height="14" />
    </objectgroup>
  </tile>
  <tile id="246" type="chest">
    <properties>
      <property name="name" value="chest_iron_open" />
      <property name="group" value="chest_iron_open" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="0" width="14" height="15" />
    </objectgroup>
  </tile>
  <tile id="247" type="chest">
    <properties>
      <property name="name" value="chest_gold" />
      <property name="group" value="chest_gold" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="1" width="14" height="14" />
    </objectgroup>
  </tile>
  <tile id="248" type="chest">
    <properties>
      <property name="name" value="chest_gold_open" />
      <property name="group" value="chest_gold_open" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="0" width="14" height="15" />
    </objectgroup>
  </tile>
  <tile id="249" type="chest">
    <properties>
      <property name="name" value="mimic" />
      <property name="group" value="mimic" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="0" width="14" height="15" />
    </objectgroup>
    <animation>
      <frame tileid="249" duration="320" />
      <frame tileid="250" duration="320" />
    </animation>
  </tile>
  <tile id="250" type="chest">
    <properties>
      <property name="name" value="mimic_f1" />
      <property name="group" value="mimic" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="0" width="14" height="15" />
    </objectgroup>
  </tile>
  <tile id="251" type="storage">
    <properties>
      <property name="name" value="barrel" />
      <property name="group" value="barrel" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="1" width="14" height="15" />
    </objectgroup>
  </tile>
  <tile id="252" type="storage">
    <properties>
      <property name="name" value="barrel_broken" />
      <property name="group" value="barrel_broken" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="253" type="storage">
    <properties>
      <property name="name" value="crate" />
      <property name="group" value="crate" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="2" width="14" height="13" />
    </objectgroup>
  </tile>
  <tile id="254" type="storage">
    <properties>
      <property name="name" value="crate_broken" />
      <property name="group" value="crate_broken" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="2" width="16" height="13" />
    </objectgroup>
  </tile>
  <tile id="255" type="storage">
    <properties>
      <property name="name" value="urn" />
      <property name="group" value="urn" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="2" y="1" width="12" height="15" />
    </objectgroup>
  </tile>
  <tile id="256" type="storage">
    <properties>
      <property name="name" value="urn_tall" />
      <property name="group" value="urn_tall" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="0" width="14" height="16" />
    </objectgroup>
  </tile>
  <tile id="257" type="storage">
    <properties>
      <property name="name" value="urn_broken" />
      <property name="group" value="urn_broken" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="258" type="bones">
    <properties>
      <property name="name" value="skull" />
      <property name="group" value="skull" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="259" type="bones">
    <properties>
      <property name="name" value="skull_pile" />
      <property name="group" value="skull_pile" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="3" width="14" height="13" />
    </objectgroup>
  </tile>
  <tile id="260" type="bones">
    <properties>
      <property name="name" value="bones_scatter" />
      <property name="group" value="bones_scatter" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="261" type="bones">
    <properties>
      <property name="name" value="ribcage" />
      <property name="group" value="ribcage" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="262" type="bones">
    <properties>
      <property name="name" value="skeleton_l" />
      <property name="group" value="skeleton" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="263" type="bones">
    <properties>
      <property name="name" value="skeleton_r" />
      <property name="group" value="skeleton" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="264" type="bones">
    <properties>
      <property name="name" value="skull_pike" />
      <property name="group" value="skull_pike" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="4" y="0" width="8" height="16" />
    </objectgroup>
  </tile>
  <tile id="265" type="crypt">
    <properties>
      <property name="name" value="coffin_top" />
      <property name="group" value="coffin" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="266" type="crypt">
    <properties>
      <property name="name" value="coffin_open_top" />
      <property name="group" value="coffin_open" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="267" type="crypt">
    <properties>
      <property name="name" value="sarcophagus_top" />
      <property name="group" value="sarcophagus" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="268" type="crypt">
    <properties>
      <property name="name" value="tombstone" />
      <property name="group" value="tombstone" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="1" width="14" height="15" />
    </objectgroup>
  </tile>
  <tile id="269" type="pillar">
    <properties>
      <property name="name" value="pillar_top" />
      <property name="group" value="pillar" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="1" width="14" height="15" />
    </objectgroup>
  </tile>
  <tile id="270" type="pillar">
    <properties>
      <property name="name" value="pillar_marble_top" />
      <property name="group" value="pillar_marble" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="1" width="14" height="15" />
    </objectgroup>
  </tile>
  <tile id="271" type="pillar">
    <properties>
      <property name="name" value="pillar_broken" />
      <property name="group" value="pillar_broken" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="272" type="statue">
    <properties>
      <property name="name" value="statue_knight_top" />
      <property name="group" value="statue_knight" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="0" width="14" height="16" />
    </objectgroup>
  </tile>
  <tile id="273" type="statue">
    <properties>
      <property name="name" value="statue_gargoyle" />
      <property name="group" value="statue_gargoyle" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="274" type="furniture">
    <properties>
      <property name="name" value="throne_top" />
      <property name="group" value="throne" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="275" type="furniture">
    <properties>
      <property name="name" value="altar_l" />
      <property name="group" value="altar" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="15" />
    </objectgroup>
  </tile>
  <tile id="276" type="furniture">
    <properties>
      <property name="name" value="altar_r" />
      <property name="group" value="altar" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="15" />
    </objectgroup>
  </tile>
  <tile id="277" type="furniture">
    <properties>
      <property name="name" value="altar_skull" />
      <property name="group" value="altar_skull" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="2" width="14" height="14" />
    </objectgroup>
  </tile>
  <tile id="278" type="magic">
    <properties>
      <property name="name" value="orb_pedestal" />
      <property name="group" value="orb_pedestal" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="1" width="15" height="15" />
    </objectgroup>
    <animation>
      <frame tileid="278" duration="220" />
      <frame tileid="279" duration="220" />
      <frame tileid="280" duration="220" />
    </animation>
  </tile>
  <tile id="279" type="magic">
    <properties>
      <property name="name" value="orb_pedestal_f1" />
      <property name="group" value="orb_pedestal" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="1" width="15" height="15" />
    </objectgroup>
  </tile>
  <tile id="280" type="magic">
    <properties>
      <property name="name" value="orb_pedestal_f2" />
      <property name="group" value="orb_pedestal" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="15" height="16" />
    </objectgroup>
  </tile>
  <tile id="281" type="crypt">
    <properties>
      <property name="name" value="coffin_bottom" />
      <property name="group" value="coffin" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="0" width="14" height="16" />
    </objectgroup>
  </tile>
  <tile id="282" type="crypt">
    <properties>
      <property name="name" value="coffin_open_bottom" />
      <property name="group" value="coffin_open" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="0" width="14" height="16" />
    </objectgroup>
  </tile>
  <tile id="283" type="crypt">
    <properties>
      <property name="name" value="sarcophagus_bottom" />
      <property name="group" value="sarcophagus" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="284" type="bars">
    <properties>
      <property name="name" value="bars" />
      <property name="group" value="bars" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="1" width="16" height="15" />
    </objectgroup>
  </tile>
  <tile id="285" type="pillar">
    <properties>
      <property name="name" value="pillar_bottom" />
      <property name="group" value="pillar" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="0" width="14" height="16" />
    </objectgroup>
  </tile>
  <tile id="286" type="pillar">
    <properties>
      <property name="name" value="pillar_marble_bottom" />
      <property name="group" value="pillar_marble" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="0" width="14" height="16" />
    </objectgroup>
  </tile>
  <tile id="287" type="bars">
    <properties>
      <property name="name" value="bars_door" />
      <property name="group" value="bars_door" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="1" width="16" height="15" />
    </objectgroup>
  </tile>
  <tile id="288" type="statue">
    <properties>
      <property name="name" value="statue_knight_bottom" />
      <property name="group" value="statue_knight" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="0" width="14" height="16" />
    </objectgroup>
  </tile>
  <tile id="289" type="bars">
    <properties>
      <property name="name" value="bars_door_open" />
      <property name="group" value="bars_door_open" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="290" type="furniture">
    <properties>
      <property name="name" value="throne_bottom" />
      <property name="group" value="throne" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="15" />
    </objectgroup>
  </tile>
  <tile id="291" type="bars">
    <properties>
      <property name="name" value="cage_hanging_top" />
      <property name="group" value="cage_hanging" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="0" width="14" height="16" />
    </objectgroup>
  </tile>
  <tile id="292" type="bars">
    <properties>
      <property name="name" value="cage" />
      <property name="group" value="cage" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="0" y="0" width="16" height="16" />
    </objectgroup>
  </tile>
  <tile id="293" type="wall_decor">
    <properties>
      <property name="name" value="banner_red" />
      <property name="group" value="banner_red" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="294" type="wall_decor">
    <properties>
      <property name="name" value="banner_skull" />
      <property name="group" value="banner_skull" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="295" type="wall_decor">
    <properties>
      <property name="name" value="banner_torn" />
      <property name="group" value="banner_torn" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="296" type="wall_decor">
    <properties>
      <property name="name" value="wall_chains" />
      <property name="group" value="wall_chains" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="297" type="wall_decor">
    <properties>
      <property name="name" value="wall_shackles" />
      <property name="group" value="wall_shackles" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="298" type="wall_decor">
    <properties>
      <property name="name" value="skull_trophy" />
      <property name="group" value="skull_trophy" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="299" type="wall_decor">
    <properties>
      <property name="name" value="wall_vent" />
      <property name="group" value="wall_vent" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="300" type="wall_decor">
    <properties>
      <property name="name" value="dart_trap" />
      <property name="group" value="dart_trap" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="301" type="decal">
    <properties>
      <property name="name" value="cobweb_tl" />
      <property name="group" value="cobweb_tl" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="302" type="decal">
    <properties>
      <property name="name" value="cobweb_tr" />
      <property name="group" value="cobweb_tr" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="303" type="decal">
    <properties>
      <property name="name" value="puddle" />
      <property name="group" value="puddle" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="304" type="decal">
    <properties>
      <property name="name" value="moss_patch" />
      <property name="group" value="moss_patch" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="305" type="decal">
    <properties>
      <property name="name" value="floor_cracks" />
      <property name="group" value="floor_cracks" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="306" type="decal">
    <properties>
      <property name="name" value="dried_stain" />
      <property name="group" value="dried_stain" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="307" type="bars">
    <properties>
      <property name="name" value="cage_hanging_bottom" />
      <property name="group" value="cage_hanging" />
      <property name="solid" type="bool" value="true" />
    </properties>
    <objectgroup draworder="index" id="2">
      <object id="1" x="1" y="0" width="14" height="14" />
    </objectgroup>
  </tile>
  <tile id="308" type="decal">
    <properties>
      <property name="name" value="floor_chains" />
      <property name="group" value="floor_chains" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="309" type="debris">
    <properties>
      <property name="name" value="rubble_small" />
      <property name="group" value="rubble_small" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="310" type="debris">
    <properties>
      <property name="name" value="straw_pile" />
      <property name="group" value="straw_pile" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="311" type="decal">
    <properties>
      <property name="name" value="ritual_circle_00" />
      <property name="group" value="ritual_circle" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="312" type="decal">
    <properties>
      <property name="name" value="ritual_circle_01" />
      <property name="group" value="ritual_circle" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="313" type="rug">
    <properties>
      <property name="name" value="carpet_royal_00" />
      <property name="group" value="carpet_royal" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="314" type="rug">
    <properties>
      <property name="name" value="carpet_royal_01" />
      <property name="group" value="carpet_royal" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="315" type="rug">
    <properties>
      <property name="name" value="carpet_royal_02" />
      <property name="group" value="carpet_royal" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="316" type="stairs">
    <properties>
      <property name="name" value="stairs_down" />
      <property name="group" value="stairs_down" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="317" type="stairs">
    <properties>
      <property name="name" value="stairs_up_top" />
      <property name="group" value="stairs_up" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="318" type="stairs">
    <properties>
      <property name="name" value="pit_hole" />
      <property name="group" value="pit_hole" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="319" type="stairs">
    <properties>
      <property name="name" value="ladder_hole" />
      <property name="group" value="ladder_hole" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="320" type="item">
    <properties>
      <property name="name" value="key_iron" />
      <property name="group" value="key_iron" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="321" type="item">
    <properties>
      <property name="name" value="key_gold" />
      <property name="group" value="key_gold" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="322" type="item">
    <properties>
      <property name="name" value="coins" />
      <property name="group" value="coins" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="323" type="item">
    <properties>
      <property name="name" value="gems" />
      <property name="group" value="gems" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="324" type="item">
    <properties>
      <property name="name" value="potion_red" />
      <property name="group" value="potion_red" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="325" type="item">
    <properties>
      <property name="name" value="potion_green" />
      <property name="group" value="potion_green" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="326" type="item">
    <properties>
      <property name="name" value="potion_blue" />
      <property name="group" value="potion_blue" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="327" type="decal">
    <properties>
      <property name="name" value="ritual_circle_10" />
      <property name="group" value="ritual_circle" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="328" type="decal">
    <properties>
      <property name="name" value="ritual_circle_11" />
      <property name="group" value="ritual_circle" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="329" type="rug">
    <properties>
      <property name="name" value="carpet_royal_10" />
      <property name="group" value="carpet_royal" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="330" type="rug">
    <properties>
      <property name="name" value="carpet_royal_11" />
      <property name="group" value="carpet_royal" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="331" type="rug">
    <properties>
      <property name="name" value="carpet_royal_12" />
      <property name="group" value="carpet_royal" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="332" type="item">
    <properties>
      <property name="name" value="scroll" />
      <property name="group" value="scroll" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="333" type="stairs">
    <properties>
      <property name="name" value="stairs_up_bottom" />
      <property name="group" value="stairs_up" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="334" type="item">
    <properties>
      <property name="name" value="spellbook" />
      <property name="group" value="spellbook" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="335" type="item">
    <properties>
      <property name="name" value="crown" />
      <property name="group" value="crown" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="336" type="item">
    <properties>
      <property name="name" value="goblet" />
      <property name="group" value="goblet" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="337" type="item">
    <properties>
      <property name="name" value="sword" />
      <property name="group" value="sword" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="338" type="magic">
    <properties>
      <property name="name" value="portal_00" />
      <property name="group" value="portal" />
      <property name="solid" type="bool" value="false" />
    </properties>
    <animation>
      <frame tileid="338" duration="150" />
      <frame tileid="339" duration="150" />
      <frame tileid="340" duration="150" />
    </animation>
  </tile>
  <tile id="339" type="magic">
    <properties>
      <property name="name" value="portal_00_f1" />
      <property name="group" value="portal" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="340" type="magic">
    <properties>
      <property name="name" value="portal_00_f2" />
      <property name="group" value="portal" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="341" type="magic">
    <properties>
      <property name="name" value="portal_01" />
      <property name="group" value="portal" />
      <property name="solid" type="bool" value="false" />
    </properties>
    <animation>
      <frame tileid="341" duration="150" />
      <frame tileid="342" duration="150" />
      <frame tileid="343" duration="150" />
    </animation>
  </tile>
  <tile id="342" type="magic">
    <properties>
      <property name="name" value="portal_01_f1" />
      <property name="group" value="portal" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="343" type="magic">
    <properties>
      <property name="name" value="portal_01_f2" />
      <property name="group" value="portal" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="345" type="rug">
    <properties>
      <property name="name" value="carpet_royal_20" />
      <property name="group" value="carpet_royal" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="346" type="rug">
    <properties>
      <property name="name" value="carpet_royal_21" />
      <property name="group" value="carpet_royal" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="347" type="rug">
    <properties>
      <property name="name" value="carpet_royal_22" />
      <property name="group" value="carpet_royal" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="348" type="magic">
    <properties>
      <property name="name" value="portal_10" />
      <property name="group" value="portal" />
      <property name="solid" type="bool" value="false" />
    </properties>
    <animation>
      <frame tileid="348" duration="150" />
      <frame tileid="349" duration="150" />
      <frame tileid="350" duration="150" />
    </animation>
  </tile>
  <tile id="349" type="magic">
    <properties>
      <property name="name" value="portal_10_f1" />
      <property name="group" value="portal" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="350" type="magic">
    <properties>
      <property name="name" value="portal_10_f2" />
      <property name="group" value="portal" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="352" type="magic">
    <properties>
      <property name="name" value="portal_11" />
      <property name="group" value="portal" />
      <property name="solid" type="bool" value="false" />
    </properties>
    <animation>
      <frame tileid="352" duration="150" />
      <frame tileid="353" duration="150" />
      <frame tileid="354" duration="150" />
    </animation>
  </tile>
  <tile id="353" type="magic">
    <properties>
      <property name="name" value="portal_11_f1" />
      <property name="group" value="portal" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <tile id="354" type="magic">
    <properties>
      <property name="name" value="portal_11_f2" />
      <property name="group" value="portal" />
      <property name="solid" type="bool" value="false" />
    </properties>
  </tile>
  <wangsets>
    <wangset name="wall caps" type="corner" tile="30">
      <wangcolor name="Dungeon wall" color="#3c4a5c" tile="30" probability="1" />
      <wangcolor name="Crypt wall" color="#b8a88a" tile="46" probability="1" />
      <wangtile tileid="16" wangid="0,0,0,0,0,0,0,1" />
      <wangtile tileid="17" wangid="0,1,0,0,0,0,0,0" />
      <wangtile tileid="18" wangid="0,1,0,0,0,0,0,1" />
      <wangtile tileid="19" wangid="0,0,0,0,0,1,0,0" />
      <wangtile tileid="20" wangid="0,0,0,0,0,1,0,1" />
      <wangtile tileid="21" wangid="0,1,0,0,0,1,0,0" />
      <wangtile tileid="22" wangid="0,1,0,0,0,1,0,1" />
      <wangtile tileid="23" wangid="0,0,0,1,0,0,0,0" />
      <wangtile tileid="24" wangid="0,0,0,1,0,0,0,1" />
      <wangtile tileid="25" wangid="0,1,0,1,0,0,0,0" />
      <wangtile tileid="26" wangid="0,1,0,1,0,0,0,1" />
      <wangtile tileid="27" wangid="0,0,0,1,0,1,0,0" />
      <wangtile tileid="28" wangid="0,0,0,1,0,1,0,1" />
      <wangtile tileid="29" wangid="0,1,0,1,0,1,0,0" />
      <wangtile tileid="30" wangid="0,1,0,1,0,1,0,1" />
      <wangtile tileid="32" wangid="0,0,0,0,0,0,0,2" />
      <wangtile tileid="33" wangid="0,2,0,0,0,0,0,0" />
      <wangtile tileid="34" wangid="0,2,0,0,0,0,0,2" />
      <wangtile tileid="35" wangid="0,0,0,0,0,2,0,0" />
      <wangtile tileid="36" wangid="0,0,0,0,0,2,0,2" />
      <wangtile tileid="37" wangid="0,2,0,0,0,2,0,0" />
      <wangtile tileid="38" wangid="0,2,0,0,0,2,0,2" />
      <wangtile tileid="39" wangid="0,0,0,2,0,0,0,0" />
      <wangtile tileid="40" wangid="0,0,0,2,0,0,0,2" />
      <wangtile tileid="41" wangid="0,2,0,2,0,0,0,0" />
      <wangtile tileid="42" wangid="0,2,0,2,0,0,0,2" />
      <wangtile tileid="43" wangid="0,0,0,2,0,2,0,0" />
      <wangtile tileid="44" wangid="0,0,0,2,0,2,0,2" />
      <wangtile tileid="45" wangid="0,2,0,2,0,2,0,0" />
      <wangtile tileid="46" wangid="0,2,0,2,0,2,0,2" />
    </wangset>
    <wangset name="pools" type="corner" tile="126">
      <wangcolor name="Water" color="#2a6ad0" tile="126" probability="1" />
      <wangcolor name="Acid" color="#6ac040" tile="142" probability="1" />
      <wangcolor name="Lava" color="#e05020" tile="158" probability="1" />
      <wangcolor name="Chasm" color="#101018" tile="174" probability="1" />
      <wangtile tileid="112" wangid="0,0,0,0,0,0,0,1" />
      <wangtile tileid="113" wangid="0,1,0,0,0,0,0,0" />
      <wangtile tileid="114" wangid="0,1,0,0,0,0,0,1" />
      <wangtile tileid="115" wangid="0,0,0,0,0,1,0,0" />
      <wangtile tileid="116" wangid="0,0,0,0,0,1,0,1" />
      <wangtile tileid="117" wangid="0,1,0,0,0,1,0,0" />
      <wangtile tileid="118" wangid="0,1,0,0,0,1,0,1" />
      <wangtile tileid="119" wangid="0,0,0,1,0,0,0,0" />
      <wangtile tileid="120" wangid="0,0,0,1,0,0,0,1" />
      <wangtile tileid="121" wangid="0,1,0,1,0,0,0,0" />
      <wangtile tileid="122" wangid="0,1,0,1,0,0,0,1" />
      <wangtile tileid="123" wangid="0,0,0,1,0,1,0,0" />
      <wangtile tileid="124" wangid="0,0,0,1,0,1,0,1" />
      <wangtile tileid="125" wangid="0,1,0,1,0,1,0,0" />
      <wangtile tileid="126" wangid="0,1,0,1,0,1,0,1" />
      <wangtile tileid="128" wangid="0,0,0,0,0,0,0,2" />
      <wangtile tileid="129" wangid="0,2,0,0,0,0,0,0" />
      <wangtile tileid="130" wangid="0,2,0,0,0,0,0,2" />
      <wangtile tileid="131" wangid="0,0,0,0,0,2,0,0" />
      <wangtile tileid="132" wangid="0,0,0,0,0,2,0,2" />
      <wangtile tileid="133" wangid="0,2,0,0,0,2,0,0" />
      <wangtile tileid="134" wangid="0,2,0,0,0,2,0,2" />
      <wangtile tileid="135" wangid="0,0,0,2,0,0,0,0" />
      <wangtile tileid="136" wangid="0,0,0,2,0,0,0,2" />
      <wangtile tileid="137" wangid="0,2,0,2,0,0,0,0" />
      <wangtile tileid="138" wangid="0,2,0,2,0,0,0,2" />
      <wangtile tileid="139" wangid="0,0,0,2,0,2,0,0" />
      <wangtile tileid="140" wangid="0,0,0,2,0,2,0,2" />
      <wangtile tileid="141" wangid="0,2,0,2,0,2,0,0" />
      <wangtile tileid="142" wangid="0,2,0,2,0,2,0,2" />
      <wangtile tileid="144" wangid="0,0,0,0,0,0,0,3" />
      <wangtile tileid="145" wangid="0,3,0,0,0,0,0,0" />
      <wangtile tileid="146" wangid="0,3,0,0,0,0,0,3" />
      <wangtile tileid="147" wangid="0,0,0,0,0,3,0,0" />
      <wangtile tileid="148" wangid="0,0,0,0,0,3,0,3" />
      <wangtile tileid="149" wangid="0,3,0,0,0,3,0,0" />
      <wangtile tileid="150" wangid="0,3,0,0,0,3,0,3" />
      <wangtile tileid="151" wangid="0,0,0,3,0,0,0,0" />
      <wangtile tileid="152" wangid="0,0,0,3,0,0,0,3" />
      <wangtile tileid="153" wangid="0,3,0,3,0,0,0,0" />
      <wangtile tileid="154" wangid="0,3,0,3,0,0,0,3" />
      <wangtile tileid="155" wangid="0,0,0,3,0,3,0,0" />
      <wangtile tileid="156" wangid="0,0,0,3,0,3,0,3" />
      <wangtile tileid="157" wangid="0,3,0,3,0,3,0,0" />
      <wangtile tileid="158" wangid="0,3,0,3,0,3,0,3" />
      <wangtile tileid="160" wangid="0,0,0,0,0,0,0,4" />
      <wangtile tileid="161" wangid="0,4,0,0,0,0,0,0" />
      <wangtile tileid="162" wangid="0,4,0,0,0,0,0,4" />
      <wangtile tileid="163" wangid="0,0,0,0,0,4,0,0" />
      <wangtile tileid="164" wangid="0,0,0,0,0,4,0,4" />
      <wangtile tileid="165" wangid="0,4,0,0,0,4,0,0" />
      <wangtile tileid="166" wangid="0,4,0,0,0,4,0,4" />
      <wangtile tileid="167" wangid="0,0,0,4,0,0,0,0" />
      <wangtile tileid="168" wangid="0,0,0,4,0,0,0,4" />
      <wangtile tileid="169" wangid="0,4,0,4,0,0,0,0" />
      <wangtile tileid="170" wangid="0,4,0,4,0,0,0,4" />
      <wangtile tileid="171" wangid="0,0,0,4,0,4,0,0" />
      <wangtile tileid="172" wangid="0,0,0,4,0,4,0,4" />
      <wangtile tileid="173" wangid="0,4,0,4,0,4,0,0" />
      <wangtile tileid="174" wangid="0,4,0,4,0,4,0,4" />
    </wangset>
  </wangsets>
</tileset>