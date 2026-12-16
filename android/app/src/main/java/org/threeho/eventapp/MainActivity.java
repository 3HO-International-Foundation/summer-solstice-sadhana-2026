package org.threeho.eventapp;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Full page loads of /program, /info… get their exported page, not the app Home.
        bridge.setWebViewClient(new StaticExportWebViewClient(bridge));
    }
}
